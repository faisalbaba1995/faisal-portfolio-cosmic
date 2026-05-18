import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 40px 80px',
        position: 'relative',
      }}
    >
      {/* Content at bottom — Sun occupies upper viewport through canvas */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="contrast-field"
        style={{ maxWidth: 620, position: 'relative', zIndex: 2 }}
      >
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 14px',
            border: '1px solid rgba(200, 194, 184, 0.15)',
            borderRadius: 3,
            background: 'rgba(200, 194, 184, 0.04)',
            backdropFilter: 'blur(8px)',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--accent)',
              opacity: 0.7,
            }}
          />
          <span
            className="mono"
            style={{
              fontSize: '0.68rem',
              color: 'var(--text-label)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Available for projects
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-protected-strong"
          style={{
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            fontWeight: 600,
            lineHeight: 1.05,
            marginBottom: 18,
            letterSpacing: '-0.03em',
          }}
        >
          Faisal
          <br />
          Hamid Baba
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-protected"
          style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: 440,
            marginBottom: 32,
            fontWeight: 300,
            letterSpacing: '0.02em',
          }}
        >
          Web designer & developer crafting pixel-perfect,
          responsive digital experiences with technical precision.
        </motion.p>

        {/* Location + Email */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="text-protected"
          style={{
            display: 'flex',
            gap: 20,
            flexWrap: 'wrap',
            marginBottom: 36,
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>Delhi, India</span>
          <a
            href="mailto:faisalhamidbaba@gmail.com"
            style={{ color: 'var(--accent)', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-bright)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--accent)')}
          >
            faisalhamidbaba@gmail.com
          </a>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
        >
          <a href="#projects" className="btn-primary">View Work</a>
          <a href="#contact" className="btn-ghost">Get In Touch</a>
          <a href="/resume.pdf" download className="btn-ghost">Resume ↓</a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="text-protected"
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          color: 'rgba(200, 194, 184, 0.3)',
          fontSize: '0.65rem',
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}
      >
        ↓ Scroll
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          #hero {
            padding: 0 20px 60px !important;
          }
        }
      `}</style>
    </section>
  )
}
