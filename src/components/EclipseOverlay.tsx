// EclipseOverlay: The Moon that transits across the sun on scroll
// Implemented with CSS + requestAnimationFrame for 60fps
import { useEffect, useRef } from 'react'

export default function EclipseOverlay() {
  const moonRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const raysRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf: number

    const update = () => {
      const scrollY = window.scrollY
      const maxScroll = document.body.scrollHeight * 0.5
      const progress = Math.min(scrollY / maxScroll, 1)

      if (moonRef.current) {
        // Moon transits from 150vw → 0vw (center) as progress goes 0 → 1
        const moonX = 150 - progress * 150
        moonRef.current.style.transform = `translateX(${moonX}vw) translateY(-50%)`
        moonRef.current.style.opacity = String(Math.min(progress * 2, 1))
      }

      if (glowRef.current) {
        // Corona glow intensifies as eclipse deepens
        const intensity = progress * 0.6
        glowRef.current.style.opacity = String(intensity)
        glowRef.current.style.boxShadow = `0 0 ${60 + progress * 120}px ${20 + progress * 60}px rgba(255, 215, 0, ${0.15 + progress * 0.25})`
      }

      raf = requestAnimationFrame(update)
    }

    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        top: '15vh',
        left: 0,
        width: '100vw',
        height: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      {/* The Moon disc */}
      <div
        ref={moonRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 220,
          height: 220,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 40% 40%, #1a1a1a 0%, #000000 100%)',
          transform: 'translateX(150vw) translateY(-50%)',
          opacity: 0,
          transition: 'none',
          willChange: 'transform, opacity',
        }}
      >
        {/* Corona glow ring */}
        <div
          ref={glowRef}
          style={{
            position: 'absolute',
            inset: -20,
            borderRadius: '50%',
            background: 'transparent',
            boxShadow: '0 0 60px 20px rgba(255, 215, 0, 0.15)',
            opacity: 0,
          }}
        />
      </div>
    </div>
  )
}
