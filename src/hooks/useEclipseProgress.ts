import { useState, useEffect, useCallback } from 'react'

export interface EclipsePhase {
  name: 'clean-sun' | 'first-contact' | 'partial' | 'deep-partial' | 'bailys-beads' | 'diamond-ring' | 'totality'
  progress: number
  occlusion: number
}

const PHASE_MAP: { maxProgress: number; name: EclipsePhase['name']; occlusion: [number, number] }[] = [
  { maxProgress: 0.12, name: 'clean-sun', occlusion: [0, 0] },
  { maxProgress: 0.18, name: 'first-contact', occlusion: [0, 0.08] },
  { maxProgress: 0.35, name: 'partial', occlusion: [0.08, 0.45] },
  { maxProgress: 0.50, name: 'deep-partial', occlusion: [0.45, 0.75] },
  { maxProgress: 0.58, name: 'bailys-beads', occlusion: [0.75, 0.95] },
  { maxProgress: 0.65, name: 'diamond-ring', occlusion: [0.95, 0.995] },
  { maxProgress: 1.00, name: 'totality', occlusion: [0.995, 1.0] },
]

// Sun position targets per section (UV space: 0-1)
export const SECTION_TARGETS = [
  { id: 'hero',       sunX: 0.50, sunY: 0.70, zoom: 1.00 },
  { id: 'about',      sunX: 0.58, sunY: 0.75, zoom: 1.05 },
  { id: 'projects',   sunX: 0.52, sunY: 0.68, zoom: 1.08 },
  { id: 'skills',     sunX: 0.42, sunY: 0.72, zoom: 1.12 },
  { id: 'experience', sunX: 0.48, sunY: 0.70, zoom: 1.08 },
  { id: 'contact',    sunX: 0.50, sunY: 0.70, zoom: 1.06 },
]

function getPhase(progress: number): EclipsePhase {
  let prev = 0
  for (const phase of PHASE_MAP) {
    if (progress <= phase.maxProgress) {
      const t = (progress - prev) / (phase.maxProgress - prev)
      const occlusion = phase.occlusion[0] + t * (phase.occlusion[1] - phase.occlusion[0])
      return { name: phase.name, progress, occlusion }
    }
    prev = phase.maxProgress
  }
  return { name: 'totality', progress: 1, occlusion: 1 }
}

function getSectionTarget(progress: number) {
  // Map progress to section index
  const breakpoints = [0, 0.12, 0.25, 0.50, 0.62, 0.70]
  let idx = 0
  for (let i = breakpoints.length - 1; i >= 0; i--) {
    if (progress >= breakpoints[i]) { idx = i; break }
  }
  const next = Math.min(idx + 1, SECTION_TARGETS.length - 1)
  const start = breakpoints[idx]
  const end = idx < breakpoints.length - 1 ? breakpoints[idx + 1] : 1.0
  const t = Math.min((progress - start) / (end - start), 1)
  // Smoothstep
  const st = t * t * (3 - 2 * t)
  const from = SECTION_TARGETS[idx]
  const to = SECTION_TARGETS[next]
  return {
    sunX: from.sunX + (to.sunX - from.sunX) * st,
    sunY: from.sunY + (to.sunY - from.sunY) * st,
    zoom: from.zoom + (to.zoom - from.zoom) * st,
  }
}

export function useEclipseProgress() {
  const [progress, setProgress] = useState(0)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight
      const p = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0
      setProgress(p)
      document.documentElement.style.setProperty('--eclipse-progress', String(p))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMouse({
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: (e.clientY / window.innerHeight) * 2 - 1,
    })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  const phase = getPhase(progress)
  const target = getSectionTarget(progress)

  return { progress, phase, mouse, target }
}
