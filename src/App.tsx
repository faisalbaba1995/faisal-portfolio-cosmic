import { useState } from 'react'
import { getPhase, getSectionTarget, useEclipseProgress } from './hooks/useEclipseProgress'
import EclipseScene from './components/EclipseScene'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'

const DEBUG_PHASES = [
  { label: 'Partial', progress: 0.42 },
  { label: 'Pre-totality', progress: 0.79 },
  { label: 'Totality', progress: 0.94 },
]

interface EclipseDebugPanelProps {
  locked: boolean
  liveProgress: number
  progress: number
  phaseName: string
  onToggleLocked: (next: boolean) => void
  onProgressChange: (next: number) => void
}

function EclipseDebugPanel({
  locked,
  liveProgress,
  progress,
  phaseName,
  onToggleLocked,
  onProgressChange,
}: EclipseDebugPanelProps) {
  return (
    <aside
      style={{
        position: 'fixed',
        right: 16,
        bottom: 16,
        zIndex: 1100,
        width: 'min(320px, calc(100vw - 32px))',
        padding: 16,
        borderRadius: 8,
        border: '1px solid rgba(240, 236, 230, 0.12)',
        background: 'rgba(7, 11, 18, 0.84)',
        backdropFilter: 'blur(14px)',
        boxShadow: '0 18px 50px rgba(0, 0, 0, 0.28)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
        <div>
          <p className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-label)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>
            Eclipse Debug
          </p>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>{phaseName}</p>
        </div>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          <input
            type="checkbox"
            checked={locked}
            onChange={e => onToggleLocked(e.currentTarget.checked)}
          />
          Lock phase
        </label>
      </div>

      <div style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
        <label className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-label)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Scene progress {progress.toFixed(2)}
        </label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={progress}
          onChange={e => onProgressChange(Number(e.currentTarget.value))}
        />
        <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
          Live scroll {liveProgress.toFixed(2)}
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {DEBUG_PHASES.map(preset => (
          <button
            key={preset.label}
            type="button"
            className="btn-ghost"
            onClick={() => {
              onToggleLocked(true)
              onProgressChange(preset.progress)
            }}
            style={{ padding: '8px 12px', fontSize: '0.72rem' }}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </aside>
  )
}

function App() {
  const { progress, mouse } = useEclipseProgress()
  const [debugLocked, setDebugLocked] = useState(false)
  const [debugProgress, setDebugProgress] = useState(DEBUG_PHASES[0].progress)
  const sceneProgress = import.meta.env.DEV && debugLocked ? debugProgress : progress
  const phase = getPhase(sceneProgress)
  const target = getSectionTarget(sceneProgress)

  return (
    <>
      {/* Layer 0: Fixed full-viewport eclipse canvas */}
      <EclipseScene progress={sceneProgress} mouse={mouse} target={target} />

      {/* Layer 1: Scrollable UI content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar progress={sceneProgress} />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
      </div>

      {import.meta.env.DEV ? (
        <EclipseDebugPanel
          locked={debugLocked}
          liveProgress={progress}
          progress={sceneProgress}
          phaseName={phase.name}
          onToggleLocked={setDebugLocked}
          onProgressChange={setDebugProgress}
        />
      ) : null}
    </>
  )
}

export default App
