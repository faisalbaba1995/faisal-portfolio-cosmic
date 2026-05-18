import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
  {
    title: 'Jhelum Kesar Co.',
    description: 'Responsive e-commerce site — brand assets, visual hierarchy, and seamless user flow from discovery to purchase.',
    url: 'https://www.jhelumkesarco.com',
    tags: ['E-commerce', 'WordPress', 'Branding'],
  },
  {
    title: 'Aptus Agency',
    description: 'High-fidelity interactive Figma prototype showcasing the full design system and UI/UX workflow.',
    url: 'https://www.figma.com/proto/XVNe7EtFfxDT0qzE0PmBvH/Aptus-Latest-Work?node-id=19-2&p=f&t=dcO40wpV8iLnIhj6-0&scaling=contain&content-scaling=fixed&page-id=0%3A1',
    tags: ['Figma', 'UI/UX', 'Prototype'],
  },
  {
    title: 'Pomegranate',
    description: 'Modern landing page with pixel-perfect mobile experience and SEO best practices built in.',
    url: 'https://www.joinpomegranate.com',
    tags: ['Landing Page', 'SEO', 'Responsive'],
  },
  {
    title: 'TimelapseME',
    description: 'Media-rich site with heavy asset optimization for speed without sacrificing visual fidelity.',
    url: 'https://www.timelapseme.com',
    tags: ['Media', 'WordPress', 'Performance'],
  },
  {
    title: 'Amble',
    description: 'Accessibility-first design — static UI transformed into an interactive, inclusive experience.',
    url: 'https://joinamble.com',
    tags: ['Health', 'Accessibility', 'Responsive'],
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
        <div
          className="glass-panel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            padding: '28px 28px',
            transition: 'border-color 0.3s ease, transform 0.25s ease',
            borderColor: hovered ? 'rgba(232, 228, 223, 0.15)' : undefined,
            transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
            <h3
              className="text-protected"
              style={{
                fontSize: '1.05rem',
                fontWeight: 600,
                color: hovered ? 'var(--accent-bright)' : 'var(--text-primary)',
                transition: 'color 0.25s',
              }}
            >
              {project.title}
            </h3>
            <span
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-label)',
                opacity: hovered ? 1 : 0.4,
                transition: 'opacity 0.25s',
              }}
            >
              ↗
            </span>
          </div>
          <p
            className="text-protected"
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              marginBottom: 16,
            }}
          >
            {project.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {project.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </a>
    </motion.div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Portfolio</p>
          <h2 className="section-title text-protected">Featured Work</h2>
          <p className="text-protected" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: 460, lineHeight: 1.7 }}>
            Production-ready sites built from Figma to deployment — each one pixel-perfect.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 16,
            maxWidth: 900,
          }}
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
