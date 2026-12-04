import { useSyncExternalStore } from 'react'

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
  return (
    <>
      <Hero />
      <SelectedWork compact={compact} />
      <Experience />
      <PracticeStudio />
      <FeaturedExperiment />
      <Closing />
    </>
  )
}
