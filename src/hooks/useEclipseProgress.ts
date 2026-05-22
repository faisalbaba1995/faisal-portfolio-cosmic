import { useState, useEffect, useCallback } from 'react'

export interface EclipsePhase {
  name: 'clean-sun' | 'first-contact' | 'partial' | 'deep-partial' | 'bailys-beads' | 'diamond-ring' | 'totality'
  progress: number
  occlusion: number
}

export interface EclipseTarget {
  sunX: number
  sunY: number
  zoom: number
}

// Totality ONLY at contact section (last ~15%)
const PHASE_MAP: { maxProgress: number; name: EclipsePhase['name']; occlusion: [number, number] }[] = [
  { maxProgress: 0.15, name: 'clean-sun', occlusion: [0, 0] },
  { maxProgress: 0.25, name: 'first-contact', occlusion: [0, 0.06] },
  { maxProgress: 0.50, name: 'partial', occlusion: [0.06, 0.40] },
  { maxProgress: 0.68, name: 'deep-partial', occlusion: [0.40, 0.72] },
  { maxProgress: 0.78, name: 'bailys-beads', occlusion: [0.72, 0.93] },
  { maxProgress: 0.86, name: 'diamond-ring', occlusion: [0.93, 0.995] },
  { maxProgress: 1.00, name: 'totality', occlusion: [0.995, 1.0] },
]

// Sun position: starts RIGHT-UPPER on hero, drifts meaningfully between sections
export const SECTION_TARGETS = [
  { id: 'hero',       sunX: 0.64, sunY: 0.76, zoom: 1.00 },
  { id: 'about',      sunX: 0.60, sunY: 0.73, zoom: 1.04 },
  { id: 'projects',   sunX: 0.54, sunY: 0.70, zoom: 1.07 },
  { id: 'skills',     sunX: 0.44, sunY: 0.74, zoom: 1.10 },
  { id: 'experience', sunX: 0.48, sunY: 0.72, zoom: 1.06 },
  { id: 'contact',    sunX: 0.50, sunY: 0.70, zoom: 1.04 },
]

export function getPhase(progress: number): EclipsePhase {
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

export function getSectionTarget(progress: number): EclipseTarget {
  const breakpoints = [0, 0.15, 0.30, 0.55, 0.72, 0.86]
  let idx = 0
  for (let i = breakpoints.length - 1; i >= 0; i--) {
    if (progress >= breakpoints[i]) { idx = i; break }
  }
  const next = Math.min(idx + 1, SECTION_TARGETS.length - 1)
  const start = breakpoints[idx]
  const end = idx < breakpoints.length - 1 ? breakpoints[idx + 1] : 1.0
  const t = Math.min((progress - start) / (end - start), 1)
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
