import { useEclipseProgress } from './hooks/useEclipseProgress'
import EclipseScene from './components/EclipseScene'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'

function App() {
  const { progress, phase, mouse, target } = useEclipseProgress()

  return (
    <>
      {/* Layer 0: Fixed full-viewport eclipse canvas */}
      <EclipseScene progress={progress} mouse={mouse} target={target} />

      {/* Layer 1: Scrollable UI content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar progress={progress} />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
      </div>
    </>
  )
}

export default App
