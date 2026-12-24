import { Footer } from "@/components/footer"
import { Hero } from "@/components/hero"
import { Navbar } from "@/components/navbar"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Journey } from "@/components/sections/journey"
import { Projects } from "@/components/sections/projects"
import { Resume } from "@/components/sections/resume"
import { Skills } from "@/components/sections/skills"

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-control bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Journey />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
