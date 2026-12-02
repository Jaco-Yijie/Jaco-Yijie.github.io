import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLangHref } from '../i18n'
import { useContent } from '../hooks'
import { links } from '../data/links'
import { Button } from './ui'

export function Hero() {
  const { portfolio: c } = useContent()
  const [preview, setPreview] = useState<'arcana' | 'stock-news'>('arcana')
  const withLang = useLangHref()
  return (
    <section id="hero" className="cinematic-hero" aria-labelledby="hero-heading">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="ambient-mesh" />
        <div className="light-orbit" />
        <div className="light-horizon" />
        <div className="atmosphere-grain" />
      </div>
      <div className="shell studio-hero-grid">
      <div className="hero-inner">
        <p className="hero-identity">
          <span aria-hidden="true" />
          {c.identity}
        </p>
        <h1 id="hero-heading" className="hero-title">
          {c.heroLines.map((line, i) => (
            <span key={line} style={{ animationDelay: `${i * 120}ms` }}>
              {line}
            </span>
          ))}
        </h1>
        <p className="hero-focus">
          {c.focus.split(' · ').map((part, i, all) => (
            <span key={part}>{i < all.length - 1 ? `${part} · ` : part}</span>
          ))}
        </p>
        <p className="hero-support">{c.heroSummary}</p>
        <dl className="hero-evidence">
          {c.evidence.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className="hero-actions">
          <Button href="#work" variant="primary" size="lg">
            {c.viewWork}
          </Button>
          <Button href={links.resume} variant="tertiary" external>
            {c.downloadResume}
          </Button>
        </div>
        <ul className="hero-meta">
          {c.heroMeta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <aside className="hero-preview" aria-label={c.workEyebrow}>
        <div className="preview-toolbar"><span>BUILD · TEST · REFINE</span><span aria-hidden="true">✳</span></div>
        <Link className="preview-image" to={withLang(`/work/${preview}`)} aria-label={`${c.caseStudy}: ${c.projects[preview].title}`}>
          <img key={preview} src={preview === 'arcana' ? '/images/projects/arcana-decks.webp' : '/images/projects/stock-news.webp'} alt={c.projects[preview].imageAlt} width="1280" height="850" />
        </Link>
        <div className="preview-caption"><span>{c.workEyebrow}</span><strong>{c.projects[preview].title}</strong></div>
        <div className="preview-switch" role="group" aria-label={c.viewProject}>
          {(['arcana', 'stock-news'] as const).map(slug => <button key={slug} type="button" aria-pressed={preview === slug} onClick={() => setPreview(slug)}>{c.projects[slug].title}</button>)}
        </div>
      </aside>
      </div>
    </section>
  )
}
