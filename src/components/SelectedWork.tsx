import { mobileThumbnails } from '../data/mobileThumbnails'
import { currentProgress } from '../data/currentProgress'
import { useState } from 'react'
import { useLang } from '../i18n'
import { Link } from 'react-router-dom'
import { useContent } from '../hooks'
import { useLangHref } from '../i18n'
import { projects } from '../data/projects'
import { isLive } from '../data/links'
import { Reveal } from './motion'
import { Eyebrow } from './ui'
import { ProjectPreview } from './ProjectPreview'

const selected = ['arcana', 'stock-news', 'seller-profit'] as const

function PddEvidence() {
  const { portfolio: c } = useContent()
  const v = c.pddVisual
  return (
    <figure className="pdd-evidence" aria-label={`${v.label}: ${v.before} → ${v.after}`}>
      <figcaption>{v.label}</figcaption>
      <div className="pdd-evidence-row">
        <p>
          <strong className="is-before">{v.before}</strong>
          <span>{v.beforeNote}</span>
        </p>
        <span className="pdd-evidence-arrow" aria-hidden="true">→</span>
        <p>
          <strong>{v.after}</strong>
          <span>{v.afterNote}</span>
        </p>
      </div>
      <p className="pdd-evidence-change">{v.change}</p>
    </figure>
  )
}

export function SelectedWork({ compact = false }: { compact?: boolean }) {
  const { portfolio: c } = useContent()
  const withLang = useLangHref()
  const { lang } = useLang()
  const [filter, setFilter] = useState('all')
  const filters = lang === 'zh' ? [['all', '全部作品'], ['arcana', '产品与体验'], ['stock-news', '自动化'], ['seller-profit', '模型评测']] : [['all', 'All work'], ['arcana', 'Product & UX'], ['stock-news', 'Automation'], ['seller-profit', 'Evaluation']]
  return (
    <section id="work" className="selected-work" aria-labelledby="work-heading">
      <div className="shell compact-section">
        <header className="section-heading">
          <Eyebrow>{c.workEyebrow}</Eyebrow>
          <h2 id="work-heading" className="editorial-title">
            {c.workTitle}
          </h2>
        </header>
        <div className="work-filters" role="group" aria-label={c.workEyebrow}>
          {filters.map(([key, label]) => <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}
        </div>
        <p className="filter-result" aria-live="polite">{filter === 'all' ? 3 : 1} {lang === 'zh' ? '个精选项目' : filter === 'all' ? 'selected projects' : 'selected project'}</p>
        <ul className="work-grid">
          {selected.filter(slug => filter === 'all' || slug === filter).map((slug, index) => {
            const copy = c.projects[slug]
            const demo = projects
              .find((p) => p.slug === slug)
              ?.ctas.find((cta) => (cta.kind === 'liveDemo' || cta.kind === 'tryDemo') && isLive(cta.href))
            if (compact) return <li key={slug} className="mobile-project">
              <Link to={withLang('/work/' + slug)}>
                {slug === 'seller-profit'
                  ? <span className="metric-thumb">{copy.result.value}</span>
                  : <img src={mobileThumbnails[slug]} alt={copy.imageAlt} width="480" height="320" />}
                <h3>{copy.title} <span aria-hidden="true">↗</span></h3>
                <p>{slug === 'seller-profit' ? copy.result.label : copy.tags.slice(0, 2).join(' · ')}</p>
              </Link>
            </li>
            return (
              <Reveal as="li" key={slug} delay={index * 60} className={`work-card work-${slug}`}>
                <article>
                  <div className="project-visual">
                    {slug === 'seller-profit' ? <PddEvidence /> : <ProjectPreview slug={slug} />}
                  </div>
                  <div className="project-copy">
                    <h3>{copy.title}</h3>
                    <p>{copy.summary}</p>
                    <p className="project-result">
                      <strong>{copy.result.value}</strong>
                      <span>{copy.result.label}</span>
                    </p>
                    <details className="project-decision"><summary>{lang === 'zh' ? '关键改进' : 'Key decisions'}</summary><p>{projectOutcome(slug, lang)}</p></details>
                    <ul className="project-tags">
                      {copy.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="project-links">
                      <Link
                        className="project-link"
                        to={withLang(`/work/${slug}`)}
                        aria-label={`${c.caseStudy}：${copy.title}`}
                      >
                        {c.caseStudy}

                      </Link>
                      {demo && isLive(demo.href) && (
                        <a
                          className="project-link"
                          href={demo.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${c.demo}：${copy.title}`}
                        >
                          {c.demo}

                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function projectOutcome(slug: string, lang: 'zh' | 'en') {
  const copy: Record<string, [string, string]> = {
    arcana: ['引擎冻结抽牌事实，LLM 只负责解读；多牌组与渐进式流式解读让流程更连贯。', 'The engine freezes draw facts; the LLM interprets them. Multiple decks and progressive streaming connect the experience.'],
    'stock-news': ['规则先筛选，大模型再复核，并用回归断言检查分类结果。', 'Rules filter first, the model reviews, and regression assertions check classification.'],
    'seller-profit': ['Python 负责确定性计算，LLM 负责解释；数值一致性与解释质量分别评测。', 'Python owns deterministic calculation; the LLM explains. Numeric consistency and explanation quality are evaluated separately.'],
  }
  return currentProgress[lang][slug]?.points.join(' ') ?? copy[slug][lang === 'zh' ? 0 : 1]
}
