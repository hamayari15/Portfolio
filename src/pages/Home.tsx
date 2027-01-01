import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Education } from '../components/Education'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Skills } from '../components/Skills'
import { Services } from '../components/Services'
import { useTitle } from '../lib/useTitle'

export function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Experience />
      <Education />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}
