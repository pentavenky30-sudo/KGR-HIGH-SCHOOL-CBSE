import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { Reveal } from '@/components/shared/Reveal'
import type { Photo } from '@/data/media'
import { cn } from '@/lib/utils'

type MetaItem = { label: string; value: string }

export function PageHero({
  kicker,
  title,
  intro,
  photo,
  meta,
  index,
  compact = false,
}: {
  kicker: string
  title: ReactNode
  intro?: string
  photo?: Photo
  meta?: MetaItem[]
  index?: string
  compact?: boolean
}) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-ink text-paper',
        compact
          ? 'pb-14 pt-32 md:pb-16 md:pt-40'
          : 'pb-16 pt-32 md:pb-24 md:pt-44',
      )}
    >
      {photo && (
        <div className="absolute inset-0 -z-10">
          <PhotoImage
            photo={photo}
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-[68%_center] opacity-55 md:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/35 md:via-ink/80 md:to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-blue/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="flex items-center justify-between gap-6">
          <Reveal y={12}>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/40"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-paper"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-paper/65">{kicker}</span>
            </nav>
          </Reveal>

          {index && (
            <Reveal y={12}>
              <span className="hidden text-[10px] font-bold tracking-[0.24em] text-paper/30 md:block">
                KGR / {index}
              </span>
            </Reveal>
          )}
        </div>

        <div className="mt-12 max-w-4xl md:mt-16">
          <Reveal>
            <p className="eyebrow text-gold">{kicker}</p>
          </Reveal>
          <Reveal delay={0.07}>
            <h1
              className={cn(
                'mt-6 font-semibold leading-[0.94] tracking-[-0.05em]',
                compact
                  ? 'text-[clamp(2.5rem,5.4vw,4.9rem)]'
                  : 'text-[clamp(2.75rem,6.4vw,6rem)]',
              )}
            >
              {title}
            </h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.14}>
              <p className="mt-7 max-w-2xl text-[14.5px] leading-[1.9] text-sky/70 md:text-[16px]">
                {intro}
              </p>
            </Reveal>
          )}
        </div>

        {meta && meta.length > 0 && (
          <Reveal delay={0.2}>
            <dl className="mt-12 grid gap-x-8 gap-y-5 border-t border-white/12 pt-7 sm:grid-cols-2 lg:grid-cols-4">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[9px] font-bold uppercase tracking-[0.22em] text-paper/35">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[13px] font-semibold leading-snug text-paper/85">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  )
}
