import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  delay?: number
}

export default function GlassPanel({ children, className = '', style, delay = 0 }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-panel ${className}`}
      style={{
        padding: '36px 40px',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}
