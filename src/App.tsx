import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import StudioSection from './components/StudioSection'
import Skills from './components/Skills'
import WhatICanBuild from './components/WhatICanBuild'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './portfolio.css'

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio-app">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <StudioSection />
      <Skills />
      <WhatICanBuild />
      <Timeline />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
