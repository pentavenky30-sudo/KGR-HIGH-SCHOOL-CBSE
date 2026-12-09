import { cn } from '@/lib/utils'

export function LogoMark({
  tone = 'dark',
  className,
}: {
  tone?: 'dark' | 'light'
  className?: string
}) {
  const dark = tone === 'dark'

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-11 w-11', className)}
      aria-hidden="true"
    >
      <path
        d="M24 2.75 42.5 8.9v13.4c0 11.25-7.4 18.9-18.5 23.1C12.9 41.2 5.5 33.55 5.5 22.3V8.9L24 2.75Z"
        fill={dark ? '#071A33' : '#FDFBF7'}
      />
      <path
        d="M24 5.35 39.9 10.6v11.7c0 9.8-6.4 16.55-15.9 20.35C14.5 38.85 8.1 32.1 8.1 22.3V10.6L24 5.35Z"
        stroke="#F0B437"
        strokeWidth="1.4"
      />
      <path
        d="M18.5 16.5v15M18.5 24l8.5-7.5M18.5 24l9.5 7.5"
        stroke={dark ? '#FDFBF7' : '#071A33'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="36.9" r="1.1" fill="#F0B437" />
    </svg>
  )
}

export function Logo({
  tone = 'dark',
  compact = false,
  className,
}: {
  tone?: 'dark' | 'light'
  compact?: boolean
  className?: string
}) {
  const light = tone === 'light'

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark tone={tone} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[15px] font-extrabold tracking-[0.12em]',
            light ? 'text-paper' : 'text-ink',
          )}
        >
          KGR
          <span className="ml-1.5 font-semibold tracking-[0.08em]">
            HIGH SCHOOL
          </span>
        </span>
        {!compact && (
          <span
            className={cn(
              'mt-1.5 text-[9px] font-semibold uppercase tracking-[0.24em]',
              light ? 'text-sky/70' : 'text-body/70',
            )}
          >
            CBSE · Mothe, Jagtial
          </span>
        )}
      </span>
    </span>
  )
}
