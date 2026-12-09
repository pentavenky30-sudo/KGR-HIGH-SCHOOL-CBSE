import { cn } from '@/lib/utils'

export type SocialName = 'Facebook' | 'Instagram' | 'YouTube'

export function SocialIcon({
  name,
  className,
}: {
  name: SocialName
  className?: string
}) {
  const classes = cn('h-4 w-4', className)

  if (name === 'Facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={classes}
        aria-hidden="true"
      >
        <path d="M13.4 21v-7.4h2.5l.4-2.9h-2.9V8.85c0-.84.24-1.41 1.44-1.41h1.54V4.84c-.27-.04-1.18-.11-2.24-.11-2.22 0-3.74 1.35-3.74 3.83v2.14H7.9v2.9h2.48V21h3.02Z" />
      </svg>
    )
  }

  if (name === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={classes}
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={classes}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="5.5"
        width="19"
        height="13"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M10.2 9.4 15.4 12l-5.2 2.6V9.4Z" fill="currentColor" />
    </svg>
  )
}
