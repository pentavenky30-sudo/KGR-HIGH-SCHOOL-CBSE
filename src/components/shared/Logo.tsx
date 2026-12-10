import { cn } from '@/lib/utils'

/**
 * Official KGR High School crest extracted directly from the uploaded school emblem
 * ("KGR HIGH SCHOOL — The End Of Education Is Character") with transparent edges.
 */
export function LogoMark({
  className,
  alt = '',
}: {
  className?: string
  alt?: string
}) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/school-crest.webp`}
      alt={alt}
      width={320}
      height={265}
      className={cn('h-11 w-auto shrink-0 object-contain md:h-[54px]', className)}
      loading="eager"
      decoding="async"
      fetchPriority="high"
    />
  )
}

export function Logo({
  tone = 'dark',
  compact = false,
  showMotto = false,
  className,
}: {
  tone?: 'dark' | 'light'
  compact?: boolean
  showMotto?: boolean
  className?: string
}) {
  const light = tone === 'light'

  return (
    <span className={cn('inline-flex items-center gap-2.5 sm:gap-3', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[14px] font-extrabold tracking-[0.1em] sm:text-[15px] sm:tracking-[0.12em]',
            light ? 'text-paper' : 'text-ink',
          )}
        >
          KGR
          <span className="ml-1.5 font-semibold tracking-[0.06em] sm:tracking-[0.08em]">
            HIGH SCHOOL
          </span>
        </span>
        {!compact && (
          <span
            className={cn(
              'mt-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em]',
              light ? 'text-sky/75' : 'text-body/75',
            )}
          >
            {showMotto
              ? 'The End Of Education Is Character'
              : 'CBSE · Mothe, Jagtial'}
          </span>
        )}
      </span>
    </span>
  )
}
