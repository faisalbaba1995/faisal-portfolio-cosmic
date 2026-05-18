import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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
        padding: '0 40px',
        height: '68px',
        background: scrolled ? 'rgba(2, 2, 2, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,215,0,0.08)' : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
          fontSize: '1.1rem',
          color: 'var(--solar-gold)',
          letterSpacing: '0.1em',
          textDecoration: 'none',
        }}
      >
        FHB<span style={{ color: 'rgba(255,215,0,0.35)', fontSize: '0.7rem', marginLeft: 2 }}>◉</span>
      </a>

      {/* Desktop Links */}
      <div
        style={{
          display: 'flex',
          gap: '36px',
          alignItems: 'center',
        }}
        className="nav-desktop"
      >
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.85rem',
              fontWeight: 500,
              color: 'rgba(255,255,255,0.65)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'color 0.25s ease',
              position: 'relative',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--solar-gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/resume.pdf"
          download
          className="btn-solar"
          style={{ padding: '9px 22px', fontSize: '0.78rem' }}
        >
          Resume ↓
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
          color: 'var(--solar-gold)',
          fontSize: '1.5rem',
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
            top: '68px',
            background: 'rgba(2,2,2,0.97)',
            backdropFilter: 'blur(20px)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '36px',
          }}
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--corona-white)',
                letterSpacing: '0.04em',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" download className="btn-solar">Resume ↓</a>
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
