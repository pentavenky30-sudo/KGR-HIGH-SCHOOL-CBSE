import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Marquee({
  children,
  className,
  speed = 38,
  reverse = false,
  pauseOnHover = true,
}: {
  children: ReactNode
  className?: string
  speed?: number
  reverse?: boolean
  pauseOnHover?: boolean
}) {
  return (
    <div
      className={cn('marquee relative flex overflow-hidden', className)}
      style={{ '--marquee-duration': `${speed}s` } as CSSProperties}
    >
      <div
        className={cn(
          'flex w-max shrink-0',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
        style={pauseOnHover ? undefined : { animationPlayState: 'running' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
