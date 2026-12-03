import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang, useLangHref } from '../i18n'
import { useContent } from '../hooks'
import { links } from '../data/links'
import { usePrefersReducedMotion } from './motion'
import { KineticArt } from './KineticArt'
import './exhibition.css'

const scenes = [
  { slug: 'arcana', zh: '折光', en: 'Refraction' },
  { slug: 'stock-news', zh: '声场', en: 'Signal field' },
  { slug: 'seller-profit', zh: '等值面', en: 'Isosurface' },
] as const

export function Hero() {
  const { portfolio: c } = useContent()
  const zh = useLang().lang === 'zh'
  const href = useLangHref()
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  const [scene, setScene] = useState(0)
  const [connecting, setConnecting] = useState(false)
  const current = scenes[scene]
  const perspectives = zh ? ['构建产品', '连接用户'] : ['Build a product', 'Connect with users']
  function selectPerspective(connect: boolean) {
    setConnecting(connect)
    setScene(connect ? 2 : 0)
  }
  return (
    <section id="hero" className="exhibition press-cover" data-scene={scene} data-connect={connecting} aria-labelledby="hero-heading">
      <div className="shell exhibit-grid">
        <header className="exhibit-intro">
          <p className="exhibit-byline">{c.identity}</p>
          <h1 id="hero-heading">{zh ? <>做出产品，<br /><em>连接用户。</em></> : <>Build it.<br /><em>Connect people.</em></>}</h1>
          <div className="role-picker" role="group" aria-label={zh ? '从两个视角认识我' : 'Explore two perspectives'}>
            {perspectives.map((label, i) => <button key={i} type="button" aria-pressed={connecting === !!i} onClick={() => selectPerspective(!!i)}>{label}</button>)}
          </div>
          <div className="role-proof" aria-live="polite">
            <p key={String(connecting)}>{connecting
              ? (zh ? '访谈里，新手卖家告诉我他们并不囤货。我放下了选品助手的方案，和他们一起验证一个更具体的问题：这单到底赚多少？' : 'New sellers told me they did not hold inventory. I dropped the sourcing assistant and tested a narrower question with them: what does this order actually earn?')
              : (zh ? '在 Arcana，抽到哪张牌由引擎记录，AI 只解读已经抽出的牌。我决定这条边界，也把洗牌、翻牌和解读做成了可以亲手体验的产品。' : 'In Arcana, the engine records each draw and AI interprets those cards. I set that boundary and designed the journey from shuffling to turning a card to reading it.')}</p>
            <Link to={href(connecting ? '/work/seller-profit' : '/work/arcana')}>{connecting ? (zh ? '看访谈如何改变方向' : 'Follow the research') : (zh ? '看 Arcana 的设计取舍' : 'Explore the design decisions')} ↗</Link>
          </div>
          <div className="exhibit-actions"><a href="#work">{c.viewWork} ↓</a><a href={links.resume || undefined} target="_blank" rel="noreferrer">{c.downloadResume}</a></div>
        </header>
        <div className="exhibit-stage">
          <div className="print-sleeve">
            <div className="print-word" aria-hidden="true" key={String(connecting)}>{connecting ? 'SELLER' : 'BUILDER'}</div>
            <KineticArt scene={scene} moving={!paused && !reduced} />
            <div className="art-caption">
              <div aria-live="polite"><p>{zh ? current.zh : current.en}</p><Link to={href('/work/' + current.slug)}>{c.projects[current.slug].title} ↗</Link></div>
              {!reduced && <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? (zh ? '继续动态' : 'Play motion') : (zh ? '暂停动态' : 'Pause motion')}</button>}
            </div>
          </div>
          <div className="scene-picker" role="group" aria-label={zh ? '选择艺术场景' : 'Choose a scene'}>
            {scenes.map((item, i) => <button type="button" key={item.slug} aria-pressed={i === scene} onClick={() => setScene(i)}><i aria-hidden="true" />{zh ? item.zh : item.en}</button>)}
          </div>
        </div>
        <dl className="exhibit-evidence">{c.evidence.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>
  )
}
