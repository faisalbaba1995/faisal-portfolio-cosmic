import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import GlassPanel from './GlassPanel'

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassPanel style={{ maxWidth: 720 }}>
            <p className="section-label">About</p>
            <h2 className="section-title text-protected">
              Turning design into production
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-protected"
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.85,
                marginBottom: 20,
              }}
            >
              I take Figma mockups and static designs and turn them into real,
              production-ready websites — pixel-perfect, responsive, and fast.
              At <span style={{ color: 'var(--accent-bright)', fontWeight: 500 }}>Aptus</span>,
              I lead cross-functional builds from wireframe to deployment,
              collaborating with designers, copywriters, and marketing teams.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="text-protected"
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.85,
                marginBottom: 20,
              }}
            >
              My core stack is{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                WordPress + Elementor
              </span>{' '}
              for production CMS builds and{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                HTML / CSS / JavaScript
              </span>{' '}
              for custom front-end work. I care about layout consistency,
              mobile-first design, SEO fundamentals, and page speed.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-protected"
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.85,
              }}
            >
              If you need a website that looks premium and loads fast — let's talk.
            </motion.p>

            {/* Stat row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.65 }}
              style={{
                display: 'flex',
                gap: 32,
                marginTop: 36,
                flexWrap: 'wrap',
              }}
            >
              {[
                { num: '6+', label: 'Years' },
                { num: '20+', label: 'Sites' },
                { num: '100%', label: 'Pixel-Perfect' },
              ].map(stat => (
                <div key={stat.label} style={{ textAlign: 'center' }}>
                  <div className="text-protected" style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--accent-bright)' }}>
                    {stat.num}
                  </div>
                  <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-label)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  )
}
