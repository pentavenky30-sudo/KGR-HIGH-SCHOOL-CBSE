import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { navLinks, school } from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFound() {
  usePageMeta(
    'Page not found — KGR High School',
    'The page you were looking for could not be found. Return to KGR High School.',
  )

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink pb-20 pt-36 text-paper">
      <div
        className="pointer-events-none absolute inset-0 grid-lines opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-blue/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow text-gold">404 · Page not found</p>
          <h1 className="mt-6 text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
            Wrong
            <br />
            <span className="serif-accent text-gradient-gold">corridor.</span>
          </h1>
          <p className="mt-7 max-w-md text-[14px] leading-[1.9] text-sky/60">
            This page does not exist — or it has moved. Let’s get you back to a
            useful part of the school.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/" variant="gold" arrow>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Button>
            <Button to="/contact" variant="ghost-light">
              Contact the school
            </Button>
          </div>
          <p className="mt-10 text-[10.5px] leading-relaxed text-paper/30">
            {school.nameWithAffiliation} · {school.addressShort}
          </p>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper/35">
            Try one of these
          </p>
          <ul className="mt-4 grid gap-1.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="group flex items-center justify-between border-b border-white/10 py-2.5 text-[14px] font-semibold text-paper/70 transition-colors hover:text-paper"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-paper/25 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
