import { motion } from 'framer-motion'
import GlassPanel from './GlassPanel'

const skills = [
  {
    title: 'Platforms & CMS',
    items: ['WordPress', 'Elementor Pro', 'Figma', 'Adobe Suite', 'Photoshop', 'InDesign'],
  },
  {
    title: 'Front-End',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Web Hosting'],
  },
  {
    title: 'Design Execution',
    items: ['Figma → Live Site', 'Mobile-First', 'UX/UI', 'Modular Templating', 'Design Systems'],
  },
  {
    title: 'Performance',
    items: ['SEO Fundamentals', 'Web Accessibility', 'Cross-Browser', 'Page Speed', 'Core Web Vitals'],
  },
  {
    title: 'Workflow',
    items: ['Agile', 'Async Communication', 'Time Estimation', 'QA & Debugging'],
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title text-protected">Core Competencies</h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            maxWidth: 900,
          }}
        >
          {skills.map((skill, i) => (
            <GlassPanel key={skill.title} delay={i * 0.08} style={{ padding: '24px 22px' }}>
              <h3
                className="text-protected"
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                  color: 'var(--accent-bright)',
                  marginBottom: 14,
                }}
              >
                {skill.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {skill.items.map(item => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}
