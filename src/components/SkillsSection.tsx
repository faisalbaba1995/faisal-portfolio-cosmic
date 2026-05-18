import { motion } from 'framer-motion'
import { useState, useRef } from 'react'

const skills = [
  {
    icon: '🖥',
    title: 'Platforms & Tools',
    items: ['WordPress', 'Elementor Pro', 'Figma', 'Adobe InDesign', 'Photoshop', 'Adobe Acrobat'],
  },
  {
    icon: '⌨',
    title: 'Web Technologies',
    items: ['HTML5', 'CSS3', 'Front-End Best Practices', 'Web Hosting'],
  },
  {
    icon: '🎨',
    title: 'Design & Execution',
    items: ['Figma to Live Site', 'Responsive Design', 'Mobile-First', 'UX/UI Aesthetics', 'Modular Templating'],
  },
  {
    icon: '⚡',
    title: 'Optimization',
    items: ['SEO Fundamentals', 'Web Accessibility', 'Cross-Browser', 'Page Speed'],
  },
  {
    icon: '🤝',
    title: 'Workflows',
    items: ['Agile Collaboration', 'Async Communication', 'Time Estimation', 'Layout Troubleshooting'],
  },
]

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[0]
  index: number
}) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    setTilt({ x: -y, y: x })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="glass-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
        onMouseMove={handleMouseMove}
        style={{
          padding: '28px 24px',
          height: '100%',
          transform: hovered
            ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
            : 'perspective(800px) rotateX(0deg) rotateY(0deg)',
          transition: 'transform 0.2s ease, border-color 0.3s ease, box-shadow 0.3s ease',
          cursor: 'default',
        }}
      >
        {/* Icon */}
        <div
          style={{
            fontSize: '2rem',
            marginBottom: 16,
            animation: hovered ? 'float-sin-2 2s ease-in-out infinite' : 'none',
          }}
        >
          {skill.icon}
        </div>

        <h3
          style={{
            fontSize: '0.95rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: hovered ? 'var(--solar-gold)' : 'var(--corona-white)',
            marginBottom: 16,
            transition: 'color 0.25s ease',
          }}
        >
          {skill.title}
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {skill.items.map(item => (
            <span key={item} className="skill-tag">
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      {/* Ambient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(255,215,0,0.04) 0%, transparent 70%)',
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
          <p className="section-label">Skills</p>
          <h2 className="section-title">
            Core{' '}
            <span className="gold-text">Competencies</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 18,
            maxWidth: 1000,
            margin: '0 auto',
          }}
        >
          {skills.map((s, i) => (
            <SkillCard key={s.title} skill={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
