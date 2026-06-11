'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  delay?: number
  className?: string
  index?: number
}

export function AnimatedCard({
  children,
  delay = 0,
  className = '',
  index = 0,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 179, 166, 0.15)' }}
      transition={{
        duration: 0.6,
        delay: delay + index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      viewport={{ once: true, margin: '-100px' }}
      className={`group rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/50 ${className}`}
    >
      {children}
    </motion.div>
  )
}
