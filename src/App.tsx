import { RootLayout } from '@layouts/RootLayout'
import { Hero, Experience, Work, Skills, Labs, About, Contact } from '@sections/index'

export default function App() {
  return (
    <RootLayout>
      <Hero />
      <Experience />
      <Work />
      <Skills />
      <Labs />
      <About />
      <Contact />
    </RootLayout>
  )
}
