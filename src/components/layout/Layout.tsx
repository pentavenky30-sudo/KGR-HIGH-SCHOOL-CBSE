import { useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { PageTransition } from '@/components/layout/PageTransition'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { getLenis } from '@/lib/lenis'

export function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return

    const id = decodeURIComponent(location.hash.slice(1))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelled = false
    let attempts = 0
    let timer = 0

    const tryScroll = () => {
      if (cancelled) return
      const target = document.getElementById(id)

      if (target) {
        const lenis = getLenis()
        if (lenis) {
          lenis.scrollTo(target, {
            offset: -84,
            duration: reduce ? 0 : 1.05,
            immediate: reduce,
          })
        } else {
          target.scrollIntoView({
            behavior: reduce ? 'auto' : 'smooth',
            block: 'start',
          })
        }
        return
      }

      attempts += 1
      if (attempts < 40) timer = window.setTimeout(tryScroll, 50)
    }

    // Wait for the outgoing page transition before looking for the target.
    timer = window.setTimeout(tryScroll, 120)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <SmoothScroll />
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
