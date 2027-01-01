import { RootLayout } from '@layouts/RootLayout'
import { Hero, Experience, PracticeTracks, Work, Skills, Labs, About, Contact } from '@sections/index'

export default function App() {
  return (
    <RootLayout>
      <Hero />
      <Experience />
      <PracticeTracks />
      <Work />
      <Skills />
      <Labs />
      <About />
      <Contact />
    </RootLayout>
  )
}
