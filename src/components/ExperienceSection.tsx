import { motion } from 'framer-motion'
import GlassPanel from './GlassPanel'

const experiences = [
  {
    title: 'Web Designer & Developer',
    company: 'Aptus',
    period: '2019 – Present',
    type: 'Full-time',
    points: [
      'Lead execution and front-end development of client websites from Figma wireframes to live deployment.',
      'Translate high-fidelity mockups into fully functional, pixel-perfect, responsive web pages.',
      'Collaborate with graphic designers, copywriters, and marketing stakeholders to refine UX and layout hierarchies.',
      'Optimize web pages for performance, mobile responsiveness, and core SEO fundamentals.',
      'Debug and resolve formatting issues, layout inconsistencies, and plugin conflicts using HTML and CSS.',
    ],
  },
  {
    title: 'Independent Web Designer',
    company: 'Freelance',
    period: 'Ongoing',
    type: 'Freelance',
    points: [
      'Design, build, and launch custom websites handling UI/UX design, hosting setup, and CMS configuration.',
      'Implement clean, modular templates and global design systems for brand consistency.',
      'Conduct cross-device testing for flawless mobile responsiveness and browser compatibility.',
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title text-protected">Professional Journey</h2>
        </motion.div>

        <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {experiences.map((exp, i) => (
            <GlassPanel key={exp.company} delay={i * 0.12}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                <div>
                  <h3 className="text-protected" style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {exp.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--accent)', fontWeight: 500, marginTop: 3 }}>
                    {exp.company}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="tag" style={{ marginBottom: 4, display: 'inline-block' }}>{exp.type}</span>
                  <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-label)', letterSpacing: '0.05em', marginTop: 4 }}>
                    {exp.period}
                  </p>
                </div>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {exp.points.map((pt, j) => (
                  <li
                    key={j}
                    className="text-protected"
                    style={{
                      display: 'flex',
                      gap: 10,
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{
                      width: 4,
                      height: 4,
                      borderRadius: '50%',
                      background: 'var(--accent)',
                      opacity: 0.4,
                      flexShrink: 0,
                      marginTop: 8,
                    }} />
                    {pt}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}
