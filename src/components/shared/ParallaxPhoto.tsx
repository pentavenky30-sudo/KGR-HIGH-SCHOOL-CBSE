import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { Photo } from '@/data/media'
import { cn } from '@/lib/utils'

export function ParallaxPhoto({
  photo,
  className,
  imgClassName,
  strength = 36,
  priority = false,
  sizes = '(min-width: 1024px) 60vw, 100vw',
}: {
  photo: Photo
  className?: string
  imgClassName?: string
  strength?: number
  priority?: boolean
  sizes?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={reduce ? undefined : { y, scale: 1.12 }}
        className={cn(
          'h-full w-full object-cover will-change-transform',
          imgClassName,
        )}
      />
    </div>
  )
}
