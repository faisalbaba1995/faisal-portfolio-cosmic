import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section" ref={ref}>
      {/* Gold glow orb */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,215,0,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: 800 }}
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title">
            Turning{' '}
            <span className="gold-text">design</span>{' '}
            into reality
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.85,
              marginBottom: 24,
              letterSpacing: '0.03em',
            }}
          >
            I take Figma mockups and PDFs and turn them into real,
            production-ready websites — pixel-perfect, responsive, and fast.
            At{' '}
            <span style={{ color: 'var(--solar-gold)', fontWeight: 600 }}>
              Aptus
            </span>
            , I've led cross-functional builds from wireframe to deployment,
            collaborating with designers, copywriters, and marketing teams.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.85,
              marginBottom: 24,
              letterSpacing: '0.03em',
            }}
          >
            My toolkit is{' '}
            <span style={{ color: 'var(--corona-white)', fontWeight: 600 }}>
              WordPress + Elementor
            </span>{' '}
            for production and{' '}
            <span style={{ color: 'var(--corona-white)', fontWeight: 600 }}>
              HTML/CSS
            </span>{' '}
            for anything custom. I care about the details — layout
            consistency, mobile-first design, SEO fundamentals, and page
            speed that doesn't compromise aesthetics.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.85,
              letterSpacing: '0.03em',
            }}
          >
            If you need a website that looks premium and loads fast —
            let's talk.
          </motion.p>

          {/* Stat pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.65, duration: 0.7 }}
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              marginTop: 48,
            }}
          >
            {[
              { num: '6+', label: 'Years Experience' },
              { num: '20+', label: 'Sites Delivered' },
              { num: '100%', label: 'Pixel-Perfect' },
            ].map(stat => (
              <div
                key={stat.label}
                className="glass-card"
                style={{ padding: '20px 32px', textAlign: 'center' }}
              >
                <div
                  className="gold-text"
                  style={{ fontSize: '2rem', fontWeight: 700 }}
                >
                  {stat.num}
                </div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginTop: 4,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
