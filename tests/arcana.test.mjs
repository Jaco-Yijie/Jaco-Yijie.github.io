import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import ts from 'typescript'

const cache = new Map()
function load(file) {
  file = resolve(file)
  if (cache.has(file)) return cache.get(file)
  const exports = {}
  cache.set(file, exports)
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  })
  new Function('exports', 'require', outputText)(exports, (specifier) => load(resolve(dirname(file), `${specifier}.ts`)))
  return exports
}
const { caseStudiesEn } = load('src/data/caseStudies.ts')
const { caseStudiesZh } = load('src/data/caseStudies.zh.ts')
const { projectOverrides, arcanaQuickRead } = load('src/data/projectUpdates.ts')
const { projects } = load('src/data/projects.ts')
const { metricValues, projectMetricIds } = load('src/data/metrics.ts')
const arcana = (studies) => studies.find((study) => study.slug === 'arcana')

test('Arcana leads the selected work and in development with usable case study and GitHub CTAs', () => {
  assert.deepEqual(projects.map((project) => project.slug), ['arcana', 'stock-news', 'seller-profit', 'taobao-analysis'])
  const project = projects[0]
  assert.equal(project.index, '01')
  assert.equal(project.status, 'development')
  assert.equal(project.ctas.find((cta) => cta.kind === 'caseStudy').href, '/work/arcana')
  assert.equal(project.ctas.find((cta) => cta.kind === 'github').href, 'https://github.com/Jaco-Yijie/arcana')
})

test('each project opens its own demo from the shared project list', () => {
  const demos = projects.flatMap(({ slug, ctas }) =>
    ctas.filter(({ kind }) => kind === 'liveDemo' || kind === 'tryDemo')
      .map(({ href }) => [slug, href]))
  assert.deepEqual(demos, [
    ['arcana', 'https://arcana-krbe2t83tlxetgmhgkqe9w.streamlit.app/'],
    ['stock-news', 'https://stocknews-c8bdpgjep9n7zrxkscggbh.streamlit.app/'],
    ['seller-profit', 'https://udify.app/chat/NTlMX91jzOFzzQpo'],
  ])
})

test('both languages retain ten matching chapters, six quick-read items and identical numeric evidence', () => {
  const zh = arcana(caseStudiesZh), en = arcana(caseStudiesEn)
  assert.equal(zh.chapters.length, 10)
  assert.deepEqual(zh.chapters.map((ch) => ch.num), en.chapters.map((ch) => ch.num))
  const numbers = (study) => JSON.stringify(study.chapters).match(/\d+(?:\.\d+)?/g).sort()
  assert.deepEqual(numbers(zh), numbers(en))
  for (const lang of ['zh', 'en']) {
    assert.equal(arcanaQuickRead[lang].items.length, 6)
    assert.equal(projectOverrides[lang].arcana.title, 'Arcana')
  }
  assert.equal(projectMetricIds.arcana.length, 3)
  assert.equal(Number(metricValues.assertions.value), 64 + 367 + 147 + 89 + 118)
  assert.ok(projectMetricIds.arcana.every((id) => metricValues[id].verified && metricValues[id].source.includes('2026-09-17')))
})

test('other project case studies and cards remain byte-for-byte unchanged', () => {
  for (const file of ['src/data/caseStudies.ts', 'src/data/caseStudies.zh.ts']) {
    const before = execFileSync('git', ['show', `HEAD:${file}`], { encoding: 'utf8' })
    const after = readFileSync(file, 'utf8')
    for (const name of ['sellerProfit', 'stockNews', 'taobao']) {
      const block = (text) => text.match(new RegExp(`const ${name}: CaseStudy = [\\s\\S]*?\\n}`))[0]
      assert.equal(block(after), block(before), `${file}: ${name}`)
    }
  }
  for (const file of ['src/content/zh.ts', 'src/content/en.ts']) {
    const before = execFileSync('git', ['show', `HEAD:${file}`], { encoding: 'utf8' })
    const after = readFileSync(file, 'utf8')
    for (const slug of ['seller-profit', 'stock-news', 'taobao-analysis']) {
      const block = (text) => text.match(new RegExp(`    '${slug}': \\{[\\s\\S]*?\\n    \\},`))[0]
      assert.equal(block(after), block(before), `${file}: ${slug}`)
    }
  }
})


test('homepage learning topics resolve to complete notes in both languages', () => {
  const { practiceTopics } = load('src/data/practiceTopics.ts')
  const { zh } = load('src/content/zh.ts')
  const { en } = load('src/content/en.ts')
  for (const bundle of [zh, en]) {
    for (const topic of practiceTopics) {
      const matches = bundle.learning.notes.filter(note => note.slug === topic.slug)
      assert.equal(matches.length, 1, `${topic.key}: missing or duplicate learning destination`)
      assert.ok(matches[0].title && matches[0].summary && matches[0].keyIdea && matches[0].source)
    }
  }
})

test('both product homepage previews ship local WebP files and bilingual homepage descriptions', () => {
  const { screenshots } = load('src/data/homepageScreenshots.ts')
  const { portfolioZh, portfolioEn } = load('src/content/portfolio.ts')
  for (const slug of ['arcana', 'stock-news']) {
    const image = readFileSync(resolve('public', screenshots[slug].slice(1)))
    assert.equal(image.toString('ascii', 0, 4), 'RIFF')
    assert.equal(image.toString('ascii', 8, 12), 'WEBP')
    assert.match(portfolioZh.projects[slug].imageAlt, /首页/)
    assert.match(portfolioEn.projects[slug].imageAlt, /homepage/)
  }
})
