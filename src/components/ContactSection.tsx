import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import GlassPanel from './GlassPanel'

export default function ContactSection() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    window.location.href = `mailto:faisalhamidbaba@gmail.com?subject=Portfolio Enquiry from ${form.name}&body=${encodeURIComponent(form.message)}`
    setSent(true)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '11px 14px',
    background: 'rgba(240, 236, 230, 0.03)',
    border: '1px solid rgba(240, 236, 230, 0.08)',
    borderRadius: 4,
    color: 'var(--text-primary)',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.88rem',
    outline: 'none',
    transition: 'border-color 0.25s ease',
  }

  return (
    <section id="contact" className="section" style={{ paddingBottom: 60 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: 560, margin: '0 auto' }}
        >
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <p className="section-label">Contact</p>
            <h2 className="section-title text-protected">Let's Connect</h2>
            <p className="text-protected" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              Have a project in mind? I'd love to hear about it.
            </p>
          </div>

          {/* Contact cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32 }}>
            <a href="mailto:faisalhamidbaba@gmail.com" style={{ display: 'block' }}>
              <GlassPanel delay={0.1} style={{ padding: '22px 16px', textAlign: 'center' }}>
                <p className="mono text-protected" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                  faisalhamidbaba@gmail.com
                </p>
              </GlassPanel>
            </a>
            <GlassPanel delay={0.15} style={{ padding: '22px 16px', textAlign: 'center' }}>
              <p className="text-protected" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Delhi, India
              </p>
            </GlassPanel>
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <GlassPanel delay={0.2}>
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                      {(['name', 'email'] as const).map(field => (
                        <div key={field}>
                          <label className="mono" style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-label)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 7 }}>
                            {field}
                          </label>
                          <input
                            type={field === 'email' ? 'email' : 'text'}
                            required
                            value={form[field]}
                            onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                            style={inputStyle}
                            onFocus={e => (e.target.style.borderColor = 'rgba(232, 228, 223, 0.2)')}
                            onBlur={e => (e.target.style.borderColor = 'rgba(240, 236, 230, 0.08)')}
                          />
                        </div>
                      ))}
                    </div>
                    <div style={{ marginBottom: 20 }}>
                      <label className="mono" style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-label)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 7 }}>
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        style={{ ...inputStyle, resize: 'vertical' }}
                        onFocus={e => (e.target.style.borderColor = 'rgba(232, 228, 223, 0.2)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(240, 236, 230, 0.08)')}
                      />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                      Send Message
                    </button>
                  </form>
                </GlassPanel>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
                <GlassPanel style={{ textAlign: 'center', padding: '48px 36px', borderColor: 'rgba(232, 228, 223, 0.12)' }}>
                  <h3 className="text-protected" style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 10 }}>
                    Message Sent
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                    Your email client should open now. I'll get back to you soon.
                  </p>
                </GlassPanel>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom CTAs */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28 }}>
            <a
              href="https://www.figma.com/proto/XVNe7EtFfxDT0qzE0PmBvH/Aptus-Latest-Work?node-id=19-2&p=f&t=dcO40wpV8iLnIhj6-0&scaling=contain&content-scaling=fixed&page-id=0%3A1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Full Portfolio ↗
            </a>
            <a href="/resume.pdf" download className="btn-ghost">Resume ↓</a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: 80, borderTop: '1px solid rgba(240, 236, 230, 0.04)', padding: '28px 40px', textAlign: 'center' }}>
        <p className="mono" style={{ fontSize: '0.7rem', color: 'rgba(240, 236, 230, 0.18)', letterSpacing: '0.06em' }}>
          © {new Date().getFullYear()} Faisal Hamid Baba
        </p>
      </div>
    </section>
  )
}
