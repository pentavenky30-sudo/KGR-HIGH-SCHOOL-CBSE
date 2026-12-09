import type { ReactNode } from 'react'
import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  kicker?: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export function SectionHeading({
  kicker,
  title,
  intro,
  tone = 'dark',
  align = 'left',
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {kicker && (
        <Reveal>
          <p
            className={cn(
              'eyebrow mb-5',
              tone === 'light' ? 'text-gold' : 'text-blue',
              align === 'center' && 'justify-center',
            )}
          >
            {kicker}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2
          className={cn(
            'text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.98] tracking-[-0.045em]',
            tone === 'light' ? 'text-paper' : 'text-ink',
            titleClassName,
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <div
            className={cn(
              'mt-6 max-w-2xl text-[15px] leading-[1.85] md:text-[16px]',
              tone === 'light' ? 'text-sky/70' : 'text-body',
              align === 'center' && 'mx-auto',
            )}
          >
            {intro}
          </div>
        </Reveal>
      )}
    </div>
  )
}
