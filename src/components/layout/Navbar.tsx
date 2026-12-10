import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { Logo } from '@/components/shared/Logo'
import { campusLinks, navLinks, school } from '@/data/school'
import { cn } from '@/lib/utils'

const primary = navLinks.slice(0, 5)
const secondary = navLinks.slice(5)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [campusOpen, setCampusOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 26)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname])

  useEffect(() => {
    setOpen(false)
    setCampusOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const previous = document.body.style.overflow
    if (open) document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setCampusOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const solid = scrolled && !open

  const linkTone = solid
    ? 'text-body hover:text-ink'
    : 'text-paper/75 hover:text-paper'
  const activeTone = solid ? 'text-ink' : 'text-paper'

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200',
          solid
            ? 'border-b border-ink/10 bg-paper/95 shadow-[0_10px_40px_-28px_rgba(7,26,51,0.4)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="container-x flex h-[74px] items-center justify-between gap-6 md:h-[86px]">
          <Link
            to="/"
            className="shrink-0"
            aria-label="KGR High School — home"
          >
            <Logo tone={solid ? 'dark' : 'light'} />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 xl:flex xl:gap-6 2xl:gap-8"
          >
            {primary.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[12px] font-bold uppercase tracking-[0.13em] transition-colors',
                    isActive ? activeTone : linkTone,
                    isActive &&
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setCampusOpen(true)}
              onMouseLeave={() => setCampusOpen(false)}
            >
              <button
                type="button"
                aria-expanded={campusOpen}
                aria-haspopup="true"
                onClick={() => setCampusOpen((value) => !value)}
                className={cn(
                  'inline-flex items-center gap-1.5 py-2 text-[12px] font-bold uppercase tracking-[0.13em] transition-colors',
                  campusLinks.some((link) => link.href === location.pathname)
                    ? activeTone
                    : linkTone,
                )}
              >
                Campus
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-300',
                    campusOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {campusOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-4"
                  >
                    <div className="overflow-hidden rounded-3xl border border-ink/10 bg-paper p-2.5 text-ink shadow-[0_30px_80px_-30px_rgba(7,26,51,0.45)]">
                      {campusLinks.map((link, index) => (
                        <Link
                          key={link.href}
                          to={link.href}
                          className="group flex items-start gap-4 rounded-2xl px-3.5 py-3 transition-colors hover:bg-chalk"
                        >
                          <span className="mt-0.5 text-[10px] font-bold tracking-[0.16em] text-blue/60">
                            0{index + 1}
                          </span>
                          <span className="flex-1">
                            <span className="flex items-center justify-between gap-2 text-[13px] font-bold">
                              {link.label}
                              <ArrowUpRight
                                className="h-3.5 w-3.5 text-ink/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="mt-1 block text-[11.5px] leading-relaxed text-body">
                              {link.description}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {secondary.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[12px] font-bold uppercase tracking-[0.13em] transition-colors',
                    isActive ? activeTone : linkTone,
                    isActive &&
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${school.phones[0].tel}`}
              className={cn(
                'hidden h-11 w-11 items-center justify-center rounded-full border transition-colors lg:inline-flex',
                solid
                  ? 'border-ink/15 text-ink hover:border-ink/40'
                  : 'border-paper/25 text-paper hover:border-paper/60',
              )}
              aria-label={`Call the school office on ${school.phones[0].display}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <Button
              to="/admissions#enquiry"
              size="sm"
              variant={solid ? 'primary' : 'gold'}
              arrow
              className="hidden h-11 sm:inline-flex"
            >
              Enquire
            </Button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors xl:hidden',
                solid
                  ? 'border-ink/15 text-ink hover:border-ink/40'
                  : 'border-paper/25 text-paper hover:border-paper/60',
              )}
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-ink text-paper xl:hidden"
          >
            <div
              className="pointer-events-none absolute inset-0 grid-lines opacity-60"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="container-x relative flex min-h-full flex-col pb-10 pt-28">
              <nav aria-label="Mobile" className="flex flex-col">
                {primary.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.035,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to={link.href}
                      className="flex items-baseline gap-4 border-b border-white/10 py-3.5"
                    >
                      <span className="text-[9px] font-bold tracking-[0.2em] text-gold">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[2rem] italic leading-none">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.23, duration: 0.45 }}
                  className="border-b border-white/10 py-4"
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold">
                    Campus
                  </p>
                  <div className="mt-3 grid gap-2.5">
                    {campusLinks.map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="flex items-center justify-between text-[1.35rem] font-semibold tracking-[-0.03em] text-paper/85"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-4 w-4 text-paper/35"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </motion.div>

                {secondary.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.29 + index * 0.035,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to={link.href}
                      className="flex items-baseline gap-4 border-b border-white/10 py-3.5"
                    >
                      <span className="text-[9px] font-bold tracking-[0.2em] text-gold">
                        {String(index + primary.length + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[2rem] italic leading-none">
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Button
                  to="/admissions#enquiry"
                  variant="gold"
                  size="md"
                  arrow
                  className="w-full"
                >
                  Admission enquiry
                </Button>
                <Button
                  href={`tel:${school.phones[0].tel}`}
                  variant="ghost-light"
                  size="md"
                  className="w-full"
                >
                  {school.phones[0].display}
                </Button>
              </div>

              <div className="mt-auto pt-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-paper/35">
                  Visit
                </p>
                <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-paper/60">
                  {school.addressShort}
                </p>
                <p className="mt-3 text-[10px] leading-relaxed text-paper/35">
                  Affiliation No. {school.affiliationNo} · Verify current details
                  with the school office.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
