import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

interface NavbarProps {
  progress: number
}

export default function Navbar({ progress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Totality begins at ~0.65 progress
  const inTotality = progress > 0.65
  const navOpacity = inTotality ? Math.max(0.4, 1 - (progress - 0.65) * 2) : 1

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 36px',
        height: '60px',
        background: scrolled ? 'rgba(6, 10, 18, 0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(240, 236, 230, 0.04)' : '1px solid transparent',
        transition: 'all 0.5s ease',
        opacity: navOpacity,
      }}
    >
      {/* Logo */}
      <a
        href="#"
        className="mono"
        style={{
          fontWeight: 500,
          fontSize: '0.9rem',
          color: inTotality ? 'var(--accent-bright)' : 'var(--accent)',
          letterSpacing: '0.08em',
          transition: 'color 0.5s ease',
        }}
      >
        FHB
      </a>

      {/* Desktop Links */}
      <div
        style={{
          display: 'flex',
          gap: '32px',
          alignItems: 'center',
        }}
        className="nav-desktop"
      >
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            style={{
              fontSize: '0.78rem',
              fontWeight: 400,
              color: inTotality ? 'rgba(232, 228, 223, 0.4)' : 'rgba(240, 236, 230, 0.45)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = inTotality ? 'rgba(232, 228, 223, 0.4)' : 'rgba(240, 236, 230, 0.45)')}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/resume.pdf"
          download
          className="btn-primary"
          style={{ padding: '7px 18px', fontSize: '0.72rem' }}
        >
          Resume
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(v => !v)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--accent)',
          fontSize: '1.3rem',
          padding: '8px',
        }}
        className="nav-hamburger"
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: '60px',
            background: 'rgba(6, 10, 18, 0.92)',
            backdropFilter: 'blur(20px)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
          }}
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '1.3rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                letterSpacing: '0.04em',
              }}
            >
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" download className="btn-primary">Resume ↓</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
