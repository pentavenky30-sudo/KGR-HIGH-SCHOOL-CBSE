import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { campusHero } from '@/data/media'
import { EASE } from '@/lib/motion'

const facts = [
  { label: 'Affiliation', value: 'CBSE · No. 3630266' },
  { label: 'Classes', value: 'Pre-primary to Class X' },
  { label: 'Campus', value: 'Mothe, Jagtial' },
]

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <PhotoImage
          photo={campusHero}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[62%_center] md:animate-slow-zoom"
        />
      </div>

      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(7,26,51,0.97)_0%,rgba(7,26,51,0.88)_38%,rgba(7,26,51,0.38)_72%,rgba(7,26,51,0.58)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/20 to-ink/55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-blue/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-9 pt-32 md:pb-12 md:pt-40">
        <div className="max-w-4xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow text-gold"
          >
            KGR High School · CBSE · Jagtial
          </motion.p>

          <h1
            aria-label="A future worth aiming for."
            className="mt-6 text-[clamp(3.15rem,8.6vw,8.4rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '112%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.08, ease: EASE }}
              >
                A future worth
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '112%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.18, ease: EASE }}
              >
                <span className="serif-accent text-gradient-gold">
                  aiming for.
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mt-6 max-w-xl text-[14px] leading-[1.9] text-sky/75 md:text-[15.5px]"
          >
            A CBSE school in Mothe, Jagtial, where children from pre-primary to
            Class X are known by name, challenged with purpose and given room
            to grow.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: EASE }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button to="/about" variant="gold" arrow>
              Explore the school
            </Button>
            <Button to="/admissions#enquiry" variant="ghost-light">
              Admission enquiry
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-12 grid gap-6 border-t border-white/15 pt-6 md:mt-16 md:grid-cols-[1fr_auto] md:items-end"
        >
          <dl className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[9px] font-bold uppercase tracking-[0.22em] text-paper/35">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[12px] font-semibold text-paper/80">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            to="/achievements"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 backdrop-blur-sm transition-colors hover:border-gold/50"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-paper/70">
              2024 · NSEJS &amp; RMO recognition
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}
