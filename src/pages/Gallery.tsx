import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { PhotoPlaceholder } from '@/components/shared/PhotoPlaceholder'
import { Reveal } from '@/components/shared/Reveal'
import {
  campusHero,
  galleryCategories,
  galleryPhotos,
} from '@/data/media'
import { school } from '@/data/school'
import { cn } from '@/lib/utils'
import { usePageMeta } from '@/hooks/usePageMeta'

type Category = (typeof galleryCategories)[number]

export function Gallery() {
  usePageMeta(
    'Photo Gallery — KGR High School (CBSE), Jagtial',
    'Browse genuine photographs of KGR High School across School campus, Classrooms, Sports, Dance and music, Cultural activities, Science activities, and School events.',
  )

  const [category, setCategory] = useState<Category>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const filtered =
    category === 'All'
      ? galleryPhotos
      : galleryPhotos.filter(
          (photo) =>
            photo.category === category || photo.tags?.includes(category),
        )

  const active = activeIndex !== null ? filtered[activeIndex] : null
  const open = activeIndex !== null

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % filtered.length,
        )
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + filtered.length) % filtered.length,
        )
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, filtered.length])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <>
      <PageHero
        kicker="Photo Gallery"
        index="08"
        compact
        title={
          <>
            A visual record of{' '}
            <span className="serif-accent text-gradient-gold">KGR.</span>
          </>
        }
        intro="Genuine photographs from the school’s public website and announcements — campus, classrooms, sports, cultural activities, science, and school events."
        photo={campusHero}
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 border-b border-ink/10 pb-8">
            <div>
              <p className="eyebrow text-blue">Browse by category</p>
              <p className="mt-4 max-w-xl text-[13px] leading-[1.85] text-body">
                Filter across seven campus areas. Select any photograph to view
                it in full size.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => {
                    setCategory(item)
                    setActiveIndex(null)
                  }}
                  className={cn(
                    'min-h-10 rounded-full border px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.12em] transition-colors',
                    category === item
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/15 text-body hover:border-ink/40 hover:text-ink',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <p
            className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-body/50"
            aria-live="polite"
          >
            {filtered.length} photograph{filtered.length === 1 ? '' : 's'} in{' '}
            {category}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-6 grid gap-6 rounded-3xl border border-ink/10 bg-chalk p-6 md:grid-cols-12 md:items-center md:p-8">
              <div className="h-56 overflow-hidden rounded-2xl md:col-span-5">
                <PhotoPlaceholder
                  kind="music"
                  label={category}
                  note="Verified school photograph to be added"
                  index="KGR"
                />
              </div>
              <div className="md:col-span-7">
                <p className="eyebrow text-blue">{category}</p>
                <h2 className="mt-3 text-[1.5rem] leading-tight tracking-[-0.03em]">
                  Verified {category.toLowerCase()} photos will appear here.
                </h2>
                <p className="mt-3 text-[13px] leading-[1.85] text-body">
                  We only publish genuine KGR High School photographs — never
                  stock or AI-generated replacements. You can also see performances
                  and school videos on the official KGR YouTube channel or explore
                  Co-Curricular Activities.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button to="/co-curricular" variant="primary" size="sm" arrow>
                    Co-Curricular Activities
                  </Button>
                  <Button
                    href={school.socials[2].href}
                    variant="outline"
                    size="sm"
                  >
                    YouTube @schsjgl7132
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((photo, index) => {
                const wide = filtered.length >= 5 && index % 5 === 0
                return (
                  <Reveal key={`${category}-${photo.src}`} delay={(index % 3) * 0.04} y={22}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Open photograph: ${photo.caption}`}
                      className={cn(
                        'group relative block w-full overflow-hidden rounded-3xl border border-ink/10 text-left focus-visible:outline-2 focus-visible:outline-offset-4',
                        wide
                          ? 'aspect-[16/11] sm:col-span-2 lg:aspect-[16/9]'
                          : 'aspect-[4/3]',
                      )}
                    >
                      <PhotoImage
                        photo={photo}
                        sizes={
                          wide
                            ? '(min-width: 1024px) 66vw, 100vw'
                            : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
                        }
                        className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                        <div>
                          <p className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-gold">
                            {photo.category}
                          </p>
                          <p className="mt-1.5 text-[12px] font-semibold leading-snug text-paper">
                            {photo.caption}
                          </p>
                        </div>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 text-paper/80 opacity-0 transition-opacity group-hover:opacity-100">
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 2H2v4M10 14h4v-4M2 2l4.5 4.5M14 14l-4.5-4.5"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </button>
                  </Reveal>
                )
              })}
            </div>
          )}

          <p className="mt-8 max-w-3xl text-[10.5px] leading-relaxed text-body/60">
            All photographs shown here are genuine KGR High School images from
            the school’s public records and announcements, served with
            responsive WebP optimization.
          </p>
        </div>
      </section>

      <AnimatePresence>
        {active && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[80] flex flex-col bg-ink/[0.98] text-paper backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph: ${active.caption}`}
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 md:px-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                  {active.category}
                </span>
                <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                <span className="text-[10px] tabular-nums text-paper/40">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filtered.length).padStart(2, '0')}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-paper/80 transition-colors hover:border-white/50 hover:text-paper"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 md:px-20 md:py-8"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                key={active.src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                src={active.src}
                srcSet={active.srcSet}
                sizes="100vw"
                width={active.width}
                height={active.height}
                alt={active.alt}
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] md:max-h-[72vh]"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filtered.length) % filtered.length,
                      )
                    }
                    className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/50 text-paper/80 backdrop-blur-sm transition-colors hover:border-white/50 hover:text-paper md:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filtered.length)
                    }
                    className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/50 text-paper/80 backdrop-blur-sm transition-colors hover:border-white/50 hover:text-paper md:right-5"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div
              className="border-t border-white/10 px-5 py-4 text-center"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-[13px] font-semibold text-paper/85">
                {active.caption}
              </p>
              <p className="mx-auto mt-1 max-w-xl text-[10px] leading-relaxed text-paper/45">
                {active.alt}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTASection
        kicker="See it for real"
        title="Photographs are only the beginning."
        intro="Arrange a campus visit through the office to experience the classrooms, labs, and grounds in person."
      />
    </>
  )
}
