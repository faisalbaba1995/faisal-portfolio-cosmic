// Projects: Totality Grid
// Diamond Ring Effect on card borders + hover orbital repulsion
import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
  {
    title: 'Jhelum Kesar Co.',
    description: 'Responsive e-commerce / brand site — brand assets, visual hierarchy, and seamless user flow from discovery to purchase.',
    url: 'https://www.jhelumkesarco.com',
    tags: ['E-commerce', 'WordPress', 'Branding'],
    image: '/projects/jhelum-kesar.png',
    size: 'large',
  },
  {
    title: 'Aptus Agency',
    description: 'Interactive Figma prototype — high-fidelity UI/UX and visual work showcasing the full design system.',
    url: 'https://www.figma.com/proto/XVNe7EtFfxDT0qzE0PmBvH/Aptus-Latest-Work?node-id=19-2&p=f&t=dcO40wpV8iLnIhj6-0&scaling=contain&content-scaling=fixed&page-id=0%3A1',
    tags: ['Figma', 'UI/UX', 'Prototype'],
    image: '/projects/aptus.png',
    size: 'small',
  },
  {
    title: 'Pomegranate',
    description: 'Modern landing page — pixel-perfect mobile experience with SEO best practices baked in.',
    url: 'https://www.joinpomegranate.com',
    tags: ['Landing Page', 'SEO', 'Health'],
    image: '/projects/pomegranate.png',
    size: 'small',
  },
  {
    title: 'TimelapseME',
    description: 'Media-rich site — heavy asset optimization for speed without sacrificing fidelity.',
    url: 'https://www.timelapseme.com',
    tags: ['Media', 'WordPress', 'Performance'],
    image: '/projects/timelapseme.png',
    size: 'wide',
  },
  {
    title: 'Amble',
    description: 'Accessibility-first design — static UI transformed into an interactive, inclusive experience.',
    url: 'https://joinamble.com',
    tags: ['Health', 'Accessibility', 'Responsive'],
    image: '/projects/amble.png',
    size: 'wide',
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 6,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 6,
    })
  }

  const gridSpan: Record<string, React.CSSProperties> = {
    large: { gridColumn: 'span 2', gridRow: 'span 2' },
    small: { gridColumn: 'span 1', gridRow: 'span 1' },
    wide: { gridColumn: 'span 2', gridRow: 'span 1' },
  }

  const imgHeight: Record<string, string> = {
    large: '260px',
    small: '160px',
    wide: '180px',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={gridSpan[project.size]}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', height: '100%', textDecoration: 'none' }}
      >
        <div
          className="glass-card diamond-ring"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => { setHovered(false); setPos({ x: 0, y: 0 }) }}
          onMouseMove={handleMouseMove}
          style={{
            height: '100%',
            overflow: 'hidden',
            transform: hovered
              ? `perspective(1000px) rotateX(${-pos.y}deg) rotateY(${pos.x}deg) translateY(-4px)`
              : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
            transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, border-color 0.3s ease',
            boxShadow: hovered
              ? '0 0 50px -12px rgba(255,215,0,0.3), 0 30px 60px -20px rgba(0,0,0,0.7)'
              : '0 4px 20px rgba(0,0,0,0.3)',
          }}
        >
          {/* Screenshot */}
          <div
            style={{
              height: imgHeight[project.size],
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top',
                transition: 'transform 0.6s ease, filter 0.4s ease',
                transform: hovered ? 'scale(1.08)' : 'scale(1)',
                filter: hovered ? 'brightness(1.1)' : 'brightness(0.85)',
              }}
            />
            {/* Gold gradient overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to bottom, transparent 40%, rgba(2,2,2,0.92) 100%)',
              }}
            />
            {/* External link badge */}
            <div
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(255,215,0,0.15)',
                border: '1px solid rgba(255,215,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                color: 'var(--solar-gold)',
                backdropFilter: 'blur(8px)',
                opacity: hovered ? 1 : 0,
                transform: hovered ? 'scale(1)' : 'scale(0.7)',
                transition: 'all 0.3s ease',
              }}
            >
              ↗
            </div>
          </div>

          {/* Card content */}
          <div style={{ padding: '20px 22px' }}>
            <h3
              style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                marginBottom: 8,
                color: hovered ? 'var(--solar-gold)' : 'var(--corona-white)',
                transition: 'color 0.25s ease',
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
                marginBottom: 16,
              }}
            >
              {project.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {project.tags.map(tag => (
                <span key={tag} className="skill-tag" style={{ fontSize: '0.7rem' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '30%',
          width: 600,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(255,140,0,0.05) 0%, transparent 70%)',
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
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">
            Featured{' '}
            <span className="gold-text">Work</span>
          </h2>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1rem',
              maxWidth: 480,
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Production-ready sites built from Figma to deployment — each one pixel-perfect.
          </p>
        </motion.div>

        {/* Totality Grid — 3 columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 18,
            maxWidth: 1100,
            margin: '0 auto',
          }}
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
