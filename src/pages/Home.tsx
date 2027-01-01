import { Hero } from '../components/Hero'
import { useTitle } from '../lib/useTitle'

export function Home() {
  useTitle()
  return (
    <>
      <Hero />
    </>
  )
}
