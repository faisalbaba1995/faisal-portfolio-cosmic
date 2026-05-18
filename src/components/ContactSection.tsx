// Contact: Eclipse Return (Success State)
// On form success: god rays burst + "sun reveal" animation
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function ContactSection() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate send — open mailto
    window.location.href = `mailto:faisalhamidbaba@gmail.com?subject=Portfolio Enquiry from ${form.name}&body=${encodeURIComponent(form.message)}`
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(255,215,0,0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">
            Let's{' '}
            <span className="gold-text">Connect</span>
          </h2>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1rem',
              marginBottom: 52,
              lineHeight: 1.7,
            }}
          >
            Have a project in mind? I'd love to hear about it and help
            bring your vision to life.
          </p>

          {/* Contact cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              marginBottom: 48,
            }}
          >
            <a
              href="mailto:faisalhamidbaba@gmail.com"
              className="glass-card"
              style={{
                display: 'block',
                padding: '28px 20px',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,215,0,0.4)'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = ''
                e.currentTarget.style.transform = ''
              }}
            >
              <div style={{ fontSize: '1.6rem', marginBottom: 10 }}>✉</div>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,215,0,0.75)' }}>
                faisalhamidbaba@gmail.com
              </p>
            </a>
            <div
              className="glass-card"
              style={{ padding: '28px 20px', textAlign: 'center' }}
            >
              <div style={{ fontSize: '1.6rem', marginBottom: 10 }}>📍</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Delhi, India
              </p>
            </div>
          </div>

          {/* Quick-contact form */}
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="glass-card"
                style={{ padding: '36px', textAlign: 'left' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  {['name', 'email'].map(field => (
                    <div key={field}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.72rem',
                          fontFamily: "'Space Mono', monospace",
                          color: 'rgba(255,215,0,0.6)',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          marginBottom: 8,
                        }}
                      >
                        {field}
                      </label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        required
                        value={form[field as keyof typeof form]}
                        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,215,0,0.15)',
                          borderRadius: 8,
                          color: 'var(--corona-white)',
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: '0.9rem',
                          outline: 'none',
                          transition: 'border-color 0.25s ease',
                        }}
                        onFocus={e => (e.target.style.borderColor = 'rgba(255,215,0,0.5)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(255,215,0,0.15)')}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.72rem',
                      fontFamily: "'Space Mono', monospace",
                      color: 'rgba(255,215,0,0.6)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      marginBottom: 8,
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,215,0,0.15)',
                      borderRadius: 8,
                      color: 'var(--corona-white)',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '0.9rem',
                      resize: 'vertical',
                      outline: 'none',
                      transition: 'border-color 0.25s ease',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(255,215,0,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,215,0,0.15)')}
                  />
                </div>
                <button type="submit" className="btn-solar" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message ✦
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="glass-card"
                style={{
                  padding: '60px 36px',
                  textAlign: 'center',
                  border: '1px solid rgba(255,215,0,0.4)',
                  boxShadow: '0 0 80px rgba(255,215,0,0.15)',
                }}
              >
                {/* God rays burst */}
                <div
                  style={{
                    position: 'relative',
                    width: 80,
                    height: 80,
                    margin: '0 auto 24px',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      background: 'var(--solar-gold)',
                      boxShadow: '0 0 40px 20px rgba(255,215,0,0.4), 0 0 80px 40px rgba(255,140,0,0.2)',
                      animation: 'pulse-corona 2s infinite',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                    }}
                  >
                    ☀
                  </div>
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  Your email client should open now. I'll get back to you as soon as possible.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Portfolio + Resume CTAs */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 36 }}>
            <a
              href="https://www.figma.com/proto/XVNe7EtFfxDT0qzE0PmBvH/Aptus-Latest-Work?node-id=19-2&p=f&t=dcO40wpV8iLnIhj6-0&scaling=contain&content-scaling=fixed&page-id=0%3A1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solar"
            >
              View Full Portfolio ↗
            </a>
            <a href="/resume.pdf" download className="btn-ghost">
              Download Resume ↓
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 80,
          borderTop: '1px solid rgba(255,215,0,0.08)',
          padding: '32px 40px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '0.78rem',
            color: 'rgba(255,255,255,0.25)',
            fontFamily: "'Space Mono', monospace",
            letterSpacing: '0.08em',
          }}
        >
          © {new Date().getFullYear()} FAISAL HAMID BABA — CRAFTED WITH SOLAR ENERGY ☀
        </p>
      </div>
    </section>
  )
}
