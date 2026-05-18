import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Web Designer & Developer',
    company: 'Aptus',
    period: '2019 – Present',
    type: 'Full-time',
    points: [
      'Lead execution and front-end development of client websites, managing the entire production pipeline from Figma wireframes to live deployment.',
      'Translate complex visual assets and high-fidelity Figma mockups into fully functional, pixel-perfect web pages.',
      'Partner with graphic designers, copywriters, and marketing stakeholders to refine UX and layout hierarchies.',
      'Optimize web pages for performance, mobile responsiveness, and core SEO fundamentals.',
      'Leverage HTML and CSS to resolve formatting issues, layout inconsistencies, and plugin conflicts.',
    ],
  },
  {
    title: 'Independent Web Designer',
    company: 'Freelance',
    period: 'Ongoing',
    type: 'Freelance',
    points: [
      'Designed, built, and launched custom websites from scratch, handling UI/UX design, hosting setup, and CMS development.',
      'Implemented clean, modular templates and global design systems for brand consistency.',
      'Conducted cross-device testing for flawless mobile responsiveness.',
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '-5%',
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(255,140,0,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title">
            Professional{' '}
            <span className="gold-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div
          style={{
            maxWidth: 720,
            margin: '0 auto',
            position: 'relative',
          }}
        >
          {/* Vertical gold line */}
          <div
            style={{
              position: 'absolute',
              left: 24,
              top: 0,
              bottom: 0,
              width: 1,
              background:
                'linear-gradient(to bottom, rgba(255,215,0,0.6) 0%, rgba(255,140,0,0.2) 100%)',
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                gap: 36,
                marginBottom: 48,
                position: 'relative',
              }}
            >
              {/* Dot */}
              <div style={{ flexShrink: 0, paddingTop: 4 }}>
                <div className="timeline-dot" />
              </div>

              {/* Card */}
              <div
                className="glass-card"
                style={{
                  padding: '28px 28px',
                  flex: 1,
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                    flexWrap: 'wrap',
                    gap: 8,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        color: 'var(--corona-white)',
                      }}
                    >
                      {exp.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--solar-gold)',
                        fontWeight: 600,
                        marginTop: 2,
                      }}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span
                      className="skill-tag"
                      style={{ fontSize: '0.7rem', marginBottom: 4, display: 'inline-block' }}
                    >
                      {exp.type}
                    </span>
                    <p
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)',
                        fontFamily: "'Space Mono', monospace",
                        letterSpacing: '0.05em',
                      }}
                    >
                      {exp.period}
                    </p>
                  </div>
                </div>

                {/* Points */}
                <ul style={{ listStyle: 'none', marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {exp.points.map((pt, j) => (
                    <li
                      key={j}
                      style={{
                        display: 'flex',
                        gap: 10,
                        fontSize: '0.875rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.65,
                      }}
                    >
                      <span
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          background: 'rgba(255,215,0,0.5)',
                          flexShrink: 0,
                          marginTop: 8,
                        }}
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
