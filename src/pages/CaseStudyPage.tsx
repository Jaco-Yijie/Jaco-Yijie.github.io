import { currentProgress } from '../data/currentProgress'
import { useEffect } from 'react'
import { Link, Navigate, useParams, useLocation } from 'react-router-dom'
import type { Block } from '../data/caseStudies'
import { getCaseStudies, getCaseStudy } from '../content'
import { projects } from '../data/projects'
import { isLive } from '../data/links'
import { useContent } from '../hooks'
import { useLang, useLangHref } from '../i18n'
import { ProjectPreview } from '../components/ProjectPreview'
import { Metric } from '../components/Metric'
import { Button, Eyebrow, Tag } from '../components/ui'
import { StatusBadge } from '../components/StatusBadge'
import { ReadingContents } from '../components/ReadingContents'
import { Reveal } from '../components/motion'
import { caseSummaries } from '../data/caseSummaries'

/* ── 单个内容块渲染 —— DESIGN_SYSTEM §9.3 ────────────────── */
function BlockView({ b, labels }: { b: Block; labels: { before: string; after: string; limitations: string } }) {
  switch (b.kind) {
    case 'p':
      return <p className="font-prose text-prose text-ink-2">{b.text}</p>

    case 'statement':
      return (
        <p className="my-10 max-w-[28ch] text-display-m text-ink lg:my-14">{b.text}</p>
      )

    case 'quote':
      return (
        <figure className="my-10 border-l-2 border-accent pl-6">
          <blockquote className="font-prose text-[1.5rem] leading-[1.5] text-ink">
            {b.text}
          </blockquote>
          {b.cite && <figcaption className="text-caption mt-3 text-ink-3">{b.cite}</figcaption>}
        </figure>
      )

    case 'list':
      return (
        <ul className="my-6 space-y-3">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3 font-prose text-prose text-ink-2">
              <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-ink-3" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )

    case 'steps':
      return (
        <ol className="my-6 space-y-4">
          {b.items.map((it, i) => (
            <li key={it.label} className="flex gap-4">
              <span className="font-mono text-[12.5px] text-ink-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
                <span className="block text-body font-medium text-ink">{it.label}</span>
                <span className="mt-1 block text-body-s text-ink-2">{it.text}</span>
              </span>
            </li>
          ))}
        </ol>
      )

    case 'table':
      return (
        <div className="my-8 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line-strong">
                {b.head.map((h, i) => (
                  <th key={i} className="text-label pb-3 pr-6 uppercase text-ink-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-b border-line align-top">
                  {r.map((cell, j) => (
                    <td
                      key={j}
                      className={`py-4 pr-6 text-body-s ${j === 0 ? 'text-ink' : 'text-ink-2'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'beforeAfter':
      return (
        <div className="my-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-surface-1 p-6">
            <p className="text-label uppercase text-ink-3">{labels.before}</p>
            <ol className="mt-4 space-y-2">
              {b.before.map((s, i) => (
                <li key={s} className="font-mono text-[12.5px] text-ink-3">
                  {i > 0 && <span className="mr-2 opacity-50">↓</span>}
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-lg border-l-2 border-accent bg-surface-1 p-6">
            <p className="text-label uppercase text-ink-2">{labels.after}</p>
            <ol className="mt-4 space-y-2">
              {b.after.map((s, i) => (
                <li key={s} className="font-mono text-[12.5px] text-ink">
                  {i > 0 && <span className="mr-2 text-accent">↓</span>}
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )

    case 'diagram':
      return (
        <figure className="my-8">
          <div
            role="img"
            aria-label={b.caption ?? 'System diagram'}
            className="overflow-x-auto rounded-lg bg-surface-2 p-6"
          >
            <pre className="font-mono text-[12.5px] leading-[1.7] text-ink-2">
              {b.lines.join('\n')}
            </pre>
          </div>
          {b.caption && <figcaption className="text-caption mt-3 text-ink-3">{b.caption}</figcaption>}
        </figure>
      )

    case 'code':
      return (
        <figure className="my-8">
          <div className="overflow-x-auto rounded-lg border-l-2 border-line-strong bg-surface-2 p-6">
            <pre className="font-mono text-mono leading-[1.7] text-ink-2">{b.lines.join('\n')}</pre>
          </div>
          {b.caption && <figcaption className="text-caption mt-3 text-ink-3">{b.caption}</figcaption>}
        </figure>
      )

    case 'limits':
      return (
        <aside className="my-8 rounded-lg border border-line bg-surface-1 p-6">
          <p className="text-label uppercase text-ink-3">{labels.limitations}</p>
          <ul className="mt-4 space-y-2">
            {b.items.map((it) => (
              <li key={it} className="text-body-s text-ink-2">
                {it}
              </li>
            ))}
          </ul>
        </aside>
      )
  }
}

/* ── 页面 ─────────────────────────────────────────────────── */
export function CaseStudyPage() {
  const { slug = '' } = useParams()
  const { hash } = useLocation()
  const { lang } = useLang()
  const c = useContent()
  const withLang = useLangHref()
  const study = getCaseStudy(lang, slug)
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [slug, hash])

  if (!study) return <Navigate to="/" replace />

  const all = getCaseStudies(lang)
  const idx = all.findIndex((x) => x.slug === slug)
  const next = all[(idx + 1) % all.length]
  const summary = caseSummaries[lang][slug]
  const labels = c.portfolio.caseSummary

  return (
    <>
      {/* Header */}
      <header className="border-b border-line">
        <div className="shell pt-[96px] pb-10 lg:pt-[112px] lg:pb-14">
          <Link to={withLang('/')+'#work'} className="text-body-s text-ink-3 transition-colors hover:text-ink">
            {c.cta.backToWork}
          </Link>

          <div className="mt-8">
            <Eyebrow>{c.sections.caseStudyEyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-[18ch] text-display-l text-ink">{study.title}</h1>
            {study.titleZh && (
              <p className="mt-2 text-[1.25rem] font-medium text-ink-2">{study.titleZh}</p>
            )}

            {project?.status && (
              <div className="mt-5">
                <StatusBadge status={project.status} />
              </div>
            )}

            <p className="mt-6 max-w-[52ch] text-body-l text-ink">{study.tagline}</p>

            {project && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.ctas
                  .filter((cta) => isLive(cta.href) && cta.variant !== 'tertiary')
                  .map((cta) => (
                    <Button
                      key={cta.kind}
                      href={cta.external ? cta.href : withLang(cta.href as string)}
                      variant={cta.variant}
                      size="md"
                      external={cta.external}
                    >
                      {c.cta[cta.kind]}
                    </Button>
                  ))}
              </div>
            )}

            {project && (
              <div className="mt-6 flex flex-wrap gap-2">
                {c.projects[project.slug].tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:max-w-[820px]">
              {[
                [c.sections.role, study.meta.role],
                [c.sections.timeline, study.meta.timeline],
                [c.sections.context, study.meta.context],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-label uppercase text-ink-3">{k}</dt>
                  <dd className="mt-1 text-body-s text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      {/* Proof strip */}
      {project && (
        <section aria-label={c.sections.projectProof} className="border-b border-line">
          <div className="shell">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 lg:grid-cols-4 lg:py-10">
              {project.metricIds.map((id) => (
                <Metric key={id} id={id} variant="card" />
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* 30 秒看懂 + 目录 */}
      {(slug === 'arcana' || slug === 'stock-news') && <div className="case-homepage shell"><ProjectPreview slug={slug} /></div>}
      {currentProgress[lang][slug] && <section className="case-current-progress shell" aria-labelledby="current-progress-heading"><p>{lang === 'zh' ? '最新进展 · 2026.12' : 'Latest progress · Dec 2026'}</p><h2 id="current-progress-heading">{currentProgress[lang][slug].title}</h2><strong>{currentProgress[lang][slug].status}</strong><ul>{currentProgress[lang][slug].points.map(point => <li key={point}>{point}</li>)}</ul><p>{lang === 'zh' ? '以下保留原阶段案例，历史指标不代表当前线上表现。' : 'The original case study follows. Historical metrics do not describe current live performance.'}</p></section>}
      <section aria-labelledby="case-summary-heading" className="border-b border-line">
        <div className="shell py-10 lg:py-12">
          {summary && (
            <>
              <h2 id="case-summary-heading" className="text-heading-m text-ink">{labels.title}</h2>
              <dl className="case-summary mt-5">
                <div>
                  <dt>{labels.problem}</dt>
                  <dd>{summary.problem}</dd>
                </div>
                <div>
                  <dt>{labels.decision}</dt>
                  <dd>{summary.decision}</dd>
                </div>
                <div>
                  <dt>{labels.result}</dt>
                  <dd>
                    <strong>{summary.result.value}</strong>
                    {summary.result.text}
                  </dd>
                </div>
              </dl>
            </>
          )}
          <nav aria-label={labels.contents} className={`case-toc ${summary ? 'mt-8' : ''}`}>
            {!summary && <h2 id="case-summary-heading" className="sr-only">{labels.contents}</h2>}
            <p className="mb-3 text-label text-ink-3">{labels.contents}</p>
            <ol>
              {study.chapters.map((ch) => (
                <li key={ch.num}>
                  <a href={`#ch-${ch.num}`}>
                    <span>{ch.num}</span>
                    {ch.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Body */}
      <div className="shell pt-12 pb-24 lg:py-20">
        <div className="xl:grid xl:grid-cols-12 xl:gap-10">
          <aside className="contents xl:col-span-3 xl:block">
            <ReadingContents label={c.sections.chapters} items={study.chapters.map((ch) => ({ id: `ch-${ch.num}`, num: ch.num, title: ch.title }))} />
          </aside>

          <div className="min-w-0 xl:col-span-8 xl:col-start-5">
            {study.chapters.map((ch) => (
              <Reveal as="section" key={ch.num} className="mb-14 scroll-mt-[100px] lg:mb-24">
                <div>
                  <p className="text-eyebrow uppercase text-accent">{ch.num}</p>
                  <h2 id={`ch-${ch.num}`} tabIndex={-1} className="reading-anchor mt-3 text-display-m text-ink">{ch.title}</h2>
                  <div className="mt-4 h-px w-10 bg-line-strong" aria-hidden="true" />
                  <div className="mt-6 max-w-[68ch] space-y-6">
                    {ch.blocks.map((b, i) => (
                      <BlockView key={i} b={b} labels={c.sections} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Footer nav */}
      <div className="border-t border-line">
        <div className="shell flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <Link to={withLang('/')+'#work'} className="text-body-s text-ink-3 transition-colors hover:text-ink">
            {c.cta.backToWork}
          </Link>
          <Link
            to={withLang(`/work/${next.slug}`)}
            className="group text-body-l text-ink transition-colors hover:text-accent"
          >
            {c.cta.next}: {next.title}{' '}
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform duration-[240ms] group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </>
  )
}
