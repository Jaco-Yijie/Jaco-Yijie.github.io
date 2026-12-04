import { useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { useLang } from '../i18n'

const mobileQuery = '(max-width: 767px)'
function subscribeMobile(update: () => void) {
  const media = window.matchMedia(mobileQuery)
  media.addEventListener('change', update)
  return () => media.removeEventListener('change', update)
}

import { Experience } from '../components/Experience'
import { PracticeStudio } from '../components/PracticeStudio'
import { Hero } from '../components/Hero'
import { SelectedWork } from '../components/SelectedWork'
import { FeaturedExperiment } from '../components/FeaturedExperiment'
import { Closing } from '../components/Closing'

export function HomePage() {
  const compact = useSyncExternalStore(subscribeMobile, () => matchMedia(mobileQuery).matches, () => false)
  const zh = useLang().lang === 'zh'
  useEffect(() => {
    if (!compact) return
    function revealTarget() {
      const target = document.getElementById(location.hash.slice(1))
      const fold = target?.closest('details.mobile-section')
      if (fold instanceof HTMLDetailsElement && !fold.open) {
        fold.open = true
        target?.scrollIntoView()
      }
    }
    window.addEventListener('hashchange', revealTarget)
    return () => window.removeEventListener('hashchange', revealTarget)
  }, [compact])
  function section(id: string, label: string, content: ReactNode) {
    if (!compact) return content
    return <details className="mobile-section" open={window.location.hash === '#' + id || undefined}>
      <summary className="shell">{label}</summary>{content}
    </details>
  }
  return (
    <>
      <Hero />
      <SelectedWork compact={compact} />
      {section('experience', zh ? '实习经历 · 腾易科技' : 'Internship · Tengyi Technology', <Experience />)}
      {section('practice-studio', zh ? '学习笔记与实践' : 'Learning and practice', <PracticeStudio />)}
      {section('motion', zh ? '观看动态设计实验' : 'Watch the motion experiment', <FeaturedExperiment />)}
      <Closing />
    </>
  )
}
