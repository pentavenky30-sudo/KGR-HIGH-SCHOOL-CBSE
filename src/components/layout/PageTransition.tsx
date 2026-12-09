import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE } from '@/lib/motion'

export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
      transition={{ duration: reduce ? 0 : 0.48, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
