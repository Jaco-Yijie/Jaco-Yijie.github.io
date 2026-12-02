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
  const current = scenes[scene]
  return (
    <section id="hero" className="exhibition" data-scene={scene} aria-labelledby="hero-heading">
      <div className="exhibition-halo" aria-hidden="true" />
      <div className="shell exhibit-grid">
        <header className="exhibit-intro">
          <p className="exhibit-byline">{c.identity}</p>
          <h1 id="hero-heading">{zh ? <>让想法<br /><em>有形。</em></> : <>Ideas<br /><em>in motion.</em></>}</h1>
          <p className="exhibit-summary">{c.heroSummary}</p>
          <div className="exhibit-actions"><a href="#work">{c.viewWork} <span aria-hidden="true">↓</span></a><a href={links.resume || undefined} target="_blank" rel="noreferrer">{c.downloadResume}</a></div>
        </header>
        <div className="exhibit-stage">
          <KineticArt scene={scene} moving={!paused && !reduced} />
          <div className="art-caption">
            <div aria-live="polite"><p>{zh ? current.zh : current.en}</p><Link to={href('/work/' + current.slug)}>{c.projects[current.slug].title} ↗</Link></div>
            {!reduced && <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? (zh ? '继续动态' : 'Play motion') : (zh ? '暂停动态' : 'Pause motion')}</button>}
          </div>
          <div className="scene-picker" role="group" aria-label={zh ? '选择艺术场景' : 'Choose a scene'}>
            {scenes.map((item, i) => <button key={item.slug} aria-pressed={i === scene} onClick={() => setScene(i)}><i aria-hidden="true" />{zh ? item.zh : item.en}</button>)}
          </div>
        </div>
        <dl className="exhibit-evidence">{c.evidence.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>
  )
}
