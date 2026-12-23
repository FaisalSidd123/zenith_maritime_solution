import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '../brand/Logo'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'
import { MobileMenu } from './MobileMenu'
import megaPhoto from '../../assets/photos/d2-assurance-800.webp'
import { DIVISIONS } from '../../content/divisions'
import { SITE } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

/**
 * v2 Navbar:
 * - No top utility bar.
 * - Height 80px, then 68px scrolled with rgba(2,26,51,0.9) and blur(14px).
 * - Icon 44px + "ZEMS" in Manrope 700 20px tracking 0.06em.
 * - Links Inter 500 15px, 32px apart, gold centre-growing underline.
 * - Compact 44px primary button radius 8px.
 */
export function Navbar({ solidAlways = false }) {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  const isHome = location.pathname === '/' && !solidAlways

  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const headerRef = useRef(null)
  const triggerRef = useRef(null)
  const closeTimerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!megaOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMegaOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [megaOpen])

  const openMegaHover = () => {
    window.clearTimeout(closeTimerRef.current)
    setMegaOpen(true)
  }

  const closeMegaHover = () => {
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 180)
  }

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setMegaOpen(true)
      window.setTimeout(() => {
        const firstLink = headerRef.current?.querySelector('[data-mega-panel] a')
        firstLink?.focus()
      }, 40)
    } else if (event.key === 'Escape') {
      setMegaOpen(false)
    }
  }

  const solidBar = !isHome || scrolled || megaOpen

  return (
    <>
      <header ref={headerRef} className="fixed top-0 right-0 left-0 z-50">
        <div
          className={`transition-all duration-300 ${
            solidBar
              ? 'h-[64px] border-b border-[var(--line-dark)] bg-[var(--glass-nav)] backdrop-blur-[14px]'
              : 'h-[76px] bg-transparent'
          }`}
        >
          <div className="zems-container flex h-full items-center justify-between gap-6">
            <Link
              to="/"
              onClick={() => setMegaOpen(false)}
              className="shrink-0 no-underline focus-visible:outline-offset-4"
              aria-label="ZEMS — Zenith Maritime Solutions Home"
            >
              <Logo variant="icon" surface="dark" withWordmark height={40} />
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
              {SITE.navLinks.map((link) => {
                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative flex h-full items-center"
                      onMouseEnter={openMegaHover}
                      onMouseLeave={closeMegaHover}
                    >
                      <button
                        ref={triggerRef}
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="services-mega-menu"
                        onClick={() => setMegaOpen((v) => !v)}
                        onKeyDown={handleTriggerKeyDown}
                        className={`zems-link relative inline-flex cursor-pointer items-center gap-1.5 bg-transparent py-1 font-display text-[15px] font-medium tracking-[0.01em] transition-colors ${
                          megaOpen
                            ? 'text-white'
                            : 'text-white/[0.78] hover:text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-[14px] w-[14px] transition-transform duration-300 ${
                            megaOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )
                }

                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMegaOpen(false)}
                    className="zems-link font-display text-[15px] font-medium tracking-[0.01em] text-white/[0.78] no-underline hover:text-white"
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                size="sm"
                to={SITE.primaryCta.to}
                className="hidden lg:inline-flex"
              >
                {SITE.primaryCta.label}
              </Button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-btn)] border border-[var(--line-dark)] text-white transition-colors hover:border-[var(--gold-light)] hover:text-[var(--gold-light)] lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {megaOpen ? (
            <motion.div
              id="services-mega-menu"
              data-mega-panel
              role="region"
              aria-label="ZEMS divisions and services"
              onMouseEnter={openMegaHover}
              onMouseLeave={closeMegaHover}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { clipPath: 'inset(0 0 100% 0)', opacity: 0.92 }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
              }
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { clipPath: 'inset(0 0 100% 0)', opacity: 0.92 }
              }
              transition={{ duration: reducedMotion ? 0.12 : 0.32, ease: EASE.tide }}
              className="hidden border-b border-[var(--line-dark)] bg-[var(--abyss)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] lg:block"
            >
              <div className="zems-container py-10">
                <div className="grid grid-cols-12 gap-6">
                  {DIVISIONS.map((div) => (
                    <div
                      key={div.id}
                      className="col-span-3 flex flex-col justify-between rounded-[var(--radius-frame)] border border-[var(--line-dark)] bg-[var(--navy)]/45 p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-[12px] font-semibold tracking-[0.06em] text-[var(--gold-light)] tabular-nums">
                            Division {div.number}
                          </span>
                          <Tag tone={div.mode === 'remote' ? 'teal' : 'gold'}>
                            {div.modeLabel}
                          </Tag>
                        </div>
                        <Link
                          to={`/services/${div.id}`}
                          onClick={() => setMegaOpen(false)}
                          className="mt-3 block font-display text-[18px] font-semibold leading-snug text-white no-underline transition-colors hover:text-[var(--gold-light)]"
                        >
                          {div.shortName}
                        </Link>
                        <ul className="mt-4 mb-0 list-none space-y-2 p-0">
                          {div.services.slice(0, 5).map((service) => (
                            <li key={service.id}>
                              <Link
                                to={`/services/${div.id}#${service.slug}`}
                                onClick={() => setMegaOpen(false)}
                                className="block font-display text-[14.5px] font-medium leading-snug text-white/[0.78] no-underline transition-colors hover:text-white"
                              >
                                {service.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to={`/services/${div.id}`}
                        onClick={() => setMegaOpen(false)}
                        className="mt-5 inline-flex items-center gap-1.5 font-display text-[13px] font-semibold text-[var(--gold-light)] no-underline transition-colors hover:text-white"
                      >
                        <span>All {div.services.length} services</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  ))}

                  <div className="col-span-3 flex flex-col justify-between">
                    <div
                      className="relative overflow-hidden rounded-[var(--radius-frame)] border border-[var(--line-dark)] bg-[var(--navy)]"
                      style={{ aspectRatio: '4/3' }}
                    >
                      <img
                        src={megaPhoto}
                        width={800}
                        height={600}
                        alt="Commercial tanker moored alongside an industrial marine storage terminal"
                        className="zems-photo h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-4">
                      <p className="m-0 font-body text-[13.5px] leading-relaxed text-white/65">
                        Not sure which division fits your vessel or assignment?
                      </p>
                      <Link
                        to="/contact"
                        onClick={() => setMegaOpen(false)}
                        className="zems-link mt-2.5 text-[14px] font-semibold text-[var(--gold-light)] no-underline"
                      >
                        Ask our team
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
