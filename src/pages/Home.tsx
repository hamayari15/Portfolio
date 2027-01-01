import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Projects } from '../components/Projects'
import { useTitle } from '../lib/useTitle'

export function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <About />
      <Projects />
    </>
  )
}
