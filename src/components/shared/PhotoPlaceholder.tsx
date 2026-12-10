import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Kind =
  | 'library'
  | 'music'
  | 'hostel'
  | 'indoor'
  | 'cocurricular'
  | 'generic'

const art: Record<Kind, ReactNode> = {
  library: (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M24 32h192M24 128h192M44 32v96M80 32v96M120 32v96M160 32v96M196 32v96" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <path d="M52 46h20v66H52zM64 46v66M88 42h24v70H88zM96 42v70M148 48h22v64h-22zM158 48v64M184 40h8v72h-8z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M50 84h24M86 78h28" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <circle cx="138" cy="24" r="9" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
    </svg>
  ),
  music: (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="120" cy="80" r="48" stroke="currentColor" strokeWidth="1.1" opacity="0.35" />
      <circle cx="120" cy="80" r="30" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
      <path d="M98 92V60l34-8v32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="93" cy="94" r="7" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="127" cy="86" r="7" stroke="currentColor" strokeWidth="1.3" />
      <path d="M24 80h20M196 80h20M40 52l12 8M188 100l12 8M40 108l12-8M188 60l12-8" stroke="currentColor" strokeWidth="1" opacity="0.45" />
    </svg>
  ),
  indoor: (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className="h-full w-full">
      <rect x="64" y="24" width="112" height="112" rx="8" stroke="currentColor" strokeWidth="1.3" />
      <rect x="76" y="36" width="88" height="88" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      <path d="M98 36v88M120 36v88M142 36v88M76 58h88M76 80h88M76 102h88" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
      <circle cx="120" cy="80" r="14" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <circle cx="80" cy="40" r="3" fill="currentColor" opacity="0.6" />
      <circle cx="160" cy="40" r="3" fill="currentColor" opacity="0.6" />
      <circle cx="80" cy="120" r="3" fill="currentColor" opacity="0.6" />
      <circle cx="160" cy="120" r="3" fill="currentColor" opacity="0.6" />
    </svg>
  ),
  cocurricular: (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M120 26l14 28 31 5-22 22 5 31-28-15-28 15 5-31-22-22 31-5 14-28z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="120" cy="76" r="48" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
    </svg>
  ),
  hostel: (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M58 132V40h124v92M46 132h148" stroke="currentColor" strokeWidth="1.2" />
      <path d="M80 60h20v20H80zM110 60h20v20h-20zM140 60h20v20h-20zM80 92h20v20H80zM110 92h20v20h-20zM140 92h20v20h-20z" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M104 132v-24h32v24M88 40V26h64v14" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <path d="M40 132h160" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
    </svg>
  ),
  generic: (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M60 124V50h120v74M50 124h140" stroke="currentColor" strokeWidth="1.2" />
      <path d="M82 70h18v18H82zM120 70h18v18h-18zM158 70h18v18h-18zM82 96h18v18H82zM120 96h18v18h-18zM158 96h18v18h-18z" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M100 50V36h40v14" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    </svg>
  ),
}

export function PhotoPlaceholder({
  kind = 'generic',
  label,
  note = 'School photograph to be added',
  index = 'KGR',
  badge = 'Illustration',
  className,
}: {
  kind?: Kind
  label: string
  note?: string
  index?: string
  badge?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative isolate flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#071a33,#0d4d8c_58%,#0a2547)] p-5 text-paper',
        className,
      )}
      role="img"
      aria-label={`${label} — architectural illustration awaiting school photograph`}
    >
      <div className="absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/25 blur-2xl" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky/10 blur-3xl" aria-hidden="true" />
      <div className="relative z-10 flex items-start justify-between gap-4">
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-paper/55">
          {index}
        </span>
        <span className="rounded-full border border-white/15 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-gold">
          {badge}
        </span>
      </div>
      <div className="relative z-10 mx-auto h-32 w-48 text-gold/75 md:h-40 md:w-60">
        {art[kind]}
      </div>
      <div className="relative z-10 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-2xl italic leading-none text-paper/90">
            {label}
          </p>
          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-paper/45">
            {note}
          </p>
        </div>
        <span className="mb-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
      </div>
    </div>
  )
}
