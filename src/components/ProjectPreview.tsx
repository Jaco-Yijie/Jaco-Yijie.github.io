import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { useContent } from '../hooks'

import { screenshots } from '../data/homepageScreenshots'

export function ProjectPreview({ slug }: { slug: keyof typeof screenshots }) {
  const { lang } = useLang()
  const { portfolio } = useContent()
  const src = screenshots[slug]
  const alt = portfolio.projects[slug].imageAlt
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    const el = dialog.current
    el?.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous; el?.close() }
  }, [open])

  const caption = lang === 'zh' ? '放大产品首页' : 'Enlarge homepage'
  return (
    <figure className="homepage-print">
      <button type="button" aria-label={`${caption}: ${alt}`} aria-haspopup="dialog"
        onClick={() => setOpen(true)} className="homepage-print-button block w-full overflow-hidden rounded-md border border-line-strong bg-surface-1 text-left transition-colors hover:border-accent">
        <img src={src} alt={alt} width="1440" height="960" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
        <span className="flex min-h-11 items-center justify-between gap-3 px-3 text-caption text-ink-2">{caption}<span aria-hidden="true">↗</span></span>
      </button>
      <dialog ref={dialog} aria-label={alt} onClose={() => setOpen(false)}
        className="m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-6xl overflow-auto rounded-lg border border-line-strong bg-bg p-3 text-ink backdrop:bg-black/80">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-body-s">{alt}</p>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 shrink-0 rounded-md border border-line-strong px-4 text-body-s">{lang === 'zh' ? '关闭' : 'Close'}</button>
        </div>
        {open && <img src={src} alt={alt} width="1440" height="960" className="h-auto w-full" />}
      </dialog>
    </figure>
  )
}
