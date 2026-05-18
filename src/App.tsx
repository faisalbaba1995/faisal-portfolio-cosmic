import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'
import EclipseOverlay from './components/EclipseOverlay'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const eclipseRef = useRef<number>(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = document.body.scrollHeight * 0.5
      const progress = Math.min(scrollY / maxScroll, 1)
      eclipseRef.current = progress
      // Update CSS custom property for eclipse effect
      document.documentElement.style.setProperty('--eclipse-progress', String(progress))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ background: 'var(--space-black)', minHeight: '100vh' }}>
      <EclipseOverlay />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <ScrollToTop />
    </div>
  )
}

export default App
