import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from './Container'
import { Grid } from './Grid'
import { Logo } from '../brand/Logo'
import { isConfirmed, PLACEHOLDERS, SITE } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Compact & aligned Footer:
 * - Padding: 72px top / 32px bottom desktop (56 / 28 mobile).
 * - Inside Container, one 12-col grid: cols 1–4 brand block, cols 5–12 four 2-col link columns.
 * - 48px below columns -> hairline -> 20px tall bottom row.
 */
export function Footer() {
  const footerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const hasLegalName = isConfirmed(PLACEHOLDERS.companyRegisteredName)
  const hasRegNumber = isConfirmed(PLACEHOLDERS.companyNumber)
  const hasEmail = isConfirmed(PLACEHOLDERS.email)
  const hasPhone = isConfirmed(PLACEHOLDERS.phone)
  const hasAddress = isConfirmed(PLACEHOLDERS.headquartersAddress)

  useGSAP(
    () => {
      const root = footerRef.current
      if (!root) return
      const cols = root.querySelectorAll('[data-footer-col]')
      if (!cols.length) return

      if (reducedMotion) {
        gsap.fromTo(
          cols,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, scrollTrigger: { trigger: root, start: 'top 92%', once: true } }
        )
        return
      }

      gsap.fromTo(
        cols,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: EASE.helmGsap,
          clearProps: 'transform',
          scrollTrigger: { trigger: root, start: 'top 90%', once: true },
        }
      )
    },
    { scope: footerRef, dependencies: [reducedMotion] }
  )

  return (
    <footer ref={footerRef} className="bg-[var(--abyss)] text-white">
      <Container className="pt-14 pb-7 lg:pt-[72px] lg:pb-8">
        <Grid className="items-start gap-y-10 lg:gap-y-0">
          {/* Cols 1–4: brand block */}
          <div data-footer-col className="col-span-12 lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 no-underline"
              aria-label="ZEMS — Zenith Maritime Solutions Home"
            >
              <Logo variant="icon" surface="dark" height={40} />
              <span className="font-display text-[17px] font-semibold leading-none tracking-[-0.005em] text-white sm:whitespace-nowrap">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-3 mb-0 max-w-xs font-display text-[14px] font-normal leading-[1.5] text-white/60">
              {SITE.tagline}
            </p>
            <Link
              to="/contact"
              className="group mt-4 inline-flex items-center gap-1.5 font-display text-[14px] font-semibold text-[var(--gold-light)] no-underline transition-colors hover:text-white"
            >
              <span>Request a surveyor</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Cols 5–12: four 2-col link columns (2x2 on mobile) */}
          <div className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
            <div data-footer-col>
              <h3 className="mb-5 font-display text-[11.5px] font-semibold leading-none tracking-[0.16em] text-[var(--gold-light)]/90 uppercase">
                Company
              </h3>
              <ul className="m-0 list-none space-y-[10px] p-0 font-display text-[14.5px] font-medium leading-[1.5]">
                {SITE.footerColumns.company.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-white/[0.68] no-underline transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-footer-col>
              <h3 className="mb-5 font-display text-[11.5px] font-semibold leading-none tracking-[0.16em] text-[var(--gold-light)]/90 uppercase">
                Divisions
              </h3>
              <ul className="m-0 list-none space-y-[10px] p-0 font-display text-[14.5px] font-medium leading-[1.5]">
                {SITE.footerColumns.divisions.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-white/[0.68] no-underline transition-colors hover:text-white xl:whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-footer-col>
              <h3 className="mb-5 font-display text-[11.5px] font-semibold leading-none tracking-[0.16em] text-[var(--gold-light)]/90 uppercase">
                By mode
              </h3>
              <ul className="m-0 list-none space-y-[10px] p-0 font-display text-[14.5px] font-medium leading-[1.5]">
                {SITE.footerColumns.byMode.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-white/[0.68] no-underline transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-footer-col className="min-w-0">
              <h3 className="mb-5 font-display text-[11.5px] font-semibold leading-none tracking-[0.16em] text-[var(--gold-light)]/90 uppercase">
                Contact
              </h3>
              <ul className="m-0 list-none space-y-[10px] p-0 font-display text-[14.5px] font-medium leading-[1.5] text-white/[0.68]">
                {hasEmail ? (
                  <li className="break-words">
                    <a
                      href={`mailto:${PLACEHOLDERS.email}`}
                      className="text-white/[0.68] no-underline transition-colors hover:text-white"
                    >
                      {PLACEHOLDERS.email}
                    </a>
                  </li>
                ) : (
                  <li>
                    <Link
                      to="/contact"
                      className="text-white/[0.68] no-underline transition-colors hover:text-white"
                    >
                      Submit an enquiry
                    </Link>
                  </li>
                )}
                {hasPhone ? <li className="break-words">{PLACEHOLDERS.phone}</li> : null}
                <li className="break-words text-white/55">
                  {hasAddress ? PLACEHOLDERS.headquartersAddress : SITE.country}
                </li>
              </ul>
            </div>
          </div>
        </Grid>

        {/* 48px below columns -> hairline -> 20px tall bottom row */}
        <div
          data-footer-col
          className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--line-dark)] pt-5 font-display text-[13px] font-normal leading-[20px] text-white/55 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {SITE.copyrightYear} {hasLegalName ? PLACEHOLDERS.companyRegisteredName : SITE.name}</span>
            {hasRegNumber ? <span>· Reg: {PLACEHOLDERS.companyNumber}</span> : null}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {SITE.legalLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-white/55 no-underline transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
