import { Experience } from '../components/Experience'
import { PracticeStudio } from '../components/PracticeStudio'
import { Hero } from '../components/Hero'
import { SelectedWork } from '../components/SelectedWork'
import { FeaturedExperiment } from '../components/FeaturedExperiment'
import { Closing } from '../components/Closing'

export function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <PracticeStudio />
      <FeaturedExperiment />
      <Closing />
    </>
  )
}
