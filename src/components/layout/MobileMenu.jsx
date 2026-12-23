import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Mail, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../brand/Logo'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'
import { DIVISIONS } from '../../content/divisions'
import { isConfirmed, PLACEHOLDERS, SITE } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

export function MobileMenu({ open, onClose }) {
  const reducedMotion = useReducedMotion()
  const [servicesExpanded, setServicesExpanded] = useState(true)

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.3, ease: EASE.helm }}
          className="fixed inset-0 z-[80] flex flex-col bg-[var(--abyss)] text-white lg:hidden"
        >
          <div className="zems-container flex h-[64px] shrink-0 items-center justify-between border-b border-[var(--line-dark)]">
            <Link to="/" onClick={onClose} className="no-underline">
              <Logo variant="icon" surface="dark" withWordmark height={36} />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-btn)] border border-[var(--line-dark)] text-white transition-colors hover:border-[var(--gold-light)] hover:text-[var(--gold-light)]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Primary mobile navigation" className="zems-container flex-1 overflow-y-auto py-8">
            <ul className="m-0 list-none space-y-2 p-0">
              <li>
                <Link
                  to="/about"
                  onClick={onClose}
                  className="block border-b border-[var(--line-dark)] py-4 font-display text-[26px] font-medium tracking-[-0.01em] text-white no-underline hover:text-[var(--gold-light)]"
                >
                  About
                </Link>
              </li>

              <li className="border-b border-[var(--line-dark)] py-3">
                <button
                  type="button"
                  aria-expanded={servicesExpanded}
                  onClick={() => setServicesExpanded((v) => !v)}
                  className="flex w-full cursor-pointer items-center justify-between py-2 text-left font-display text-[26px] font-medium tracking-[-0.01em] text-white"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[var(--gold-light)] transition-transform duration-300 ${
                      servicesExpanded ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {servicesExpanded ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: EASE.helm }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2.5 pb-3 pt-2">
                        {DIVISIONS.map((div) => (
                          <Link
                            key={div.id}
                            to={`/services/${div.id}`}
                            onClick={onClose}
                            className="flex items-center justify-between rounded-[var(--radius-frame)] border border-[var(--line-dark)] bg-[var(--navy)]/60 px-4 py-3 no-underline transition-colors hover:border-[var(--gold-light)]"
                          >
                            <div>
                              <span className="block font-display text-[12px] font-semibold tracking-[0.06em] text-[var(--gold-light)]/90">
                                Division {div.number} · {div.services.length} services
                              </span>
                              <span className="mt-1 block font-display text-[15px] font-medium text-white">
                                {div.shortName}
                              </span>
                              <span className="mt-0.5 block font-body text-[13.5px] text-white/65">
                                {div.mode === 'remote' ? 'Remote advisory' : 'Onboard attendance'}
                              </span>
                            </div>
                            <Tag tone={div.mode === 'remote' ? 'teal' : 'gold'}>
                              {div.modeLabel}
                            </Tag>
                          </Link>
                        ))}
                        <Link
                          to="/services"
                          onClick={onClose}
                          className="block pt-2 font-display text-[14px] font-semibold text-[var(--gold-light)] no-underline"
                        >
                          All services →
                        </Link>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  to="/#how-we-work"
                  onClick={onClose}
                  className="block border-b border-[var(--line-dark)] py-4 font-display text-[26px] font-medium tracking-[-0.01em] text-white no-underline hover:text-[var(--gold-light)]"
                >
                  How we work
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="block border-b border-[var(--line-dark)] py-4 font-display text-[26px] font-medium tracking-[-0.01em] text-white no-underline hover:text-[var(--gold-light)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="zems-container shrink-0 space-y-3 border-t border-[var(--line-dark)] py-6">
            <Button variant="primary" to="/contact" icon onClick={onClose} className="w-full">
              {SITE.primaryCta.label}
            </Button>
            {isConfirmed(PLACEHOLDERS.email) ? (
              <Button variant="secondary" href={`mailto:${PLACEHOLDERS.email}`} className="w-full">
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Email our team
              </Button>
            ) : (
              <Button variant="secondary" to="/contact" onClick={onClose} className="w-full">
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Contact our team
              </Button>
            )}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
