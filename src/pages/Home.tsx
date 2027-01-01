import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { useTitle } from '../lib/useTitle'

export function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <About />
    </>
  )
}
