import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail } from 'lucide-react'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { PhotoSlot } from '../../components/media/PhotoSlot'
import { hasPhoto } from '../../lib/photos'
import { HOME_CONTENT } from '../../content/home'
import { isConfirmed, PLACEHOLDERS } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * v2 Call to action: 560px tall, C1 photo (or reuses D2 tanker photo if C1 missing),
 * abyss overlay 0.72, centred H2, tagline line, and two buttons.
 * Curved top edge flattens on scroll (only here and 03 Divisions);
 * background photo zooms out 1.25 -> 1 scrubbed; content fades up at 50% visible.
 */
export function Cta({ showCurve = true, curveTone = 'white' }) {
  const sectionRef = useRef(null)
  const curveRef = useRef(null)
  const mediaRef = useRef(null)
  const contentRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const hasEmail = isConfirmed(PLACEHOLDERS.email)
  const emailHref = hasEmail ? `mailto:${PLACEHOLDERS.email}` : '/contact'
  const bgPrefix = hasPhoto('c1-dusk') ? 'c1-dusk' : 'd2-assurance'
  const curveFill = curveTone === 'chart' ? 'var(--chart)' : 'var(--white)'

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      if (reducedMotion) {
        if (curveRef.current) gsap.set(curveRef.current, { scaleY: 0 })
        if (mediaRef.current) gsap.set(mediaRef.current, { scale: 1 })
        if (contentRef.current) gsap.set(contentRef.current, { opacity: 1, y: 0 })
        return
      }

      if (curveRef.current) {
        gsap.fromTo(
          curveRef.current,
          { scaleY: 1 },
          {
            scaleY: 0,
            ease: EASE.tideGsap,
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              end: 'top 35%',
              scrub: 0.8,
            },
          }
        )
      }

      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.25 },
          {
            scale: 1,
            ease: EASE.tideGsap,
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        )
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: EASE.helmGsap,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 55%',
              once: true,
            },
          }
        )
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <section
      ref={sectionRef}
      id="cta"
      data-tone="abyss"
      aria-labelledby="cta-heading"
      className="relative flex min-h-[480px] items-center overflow-hidden bg-[var(--abyss)] py-20 text-white lg:min-h-[560px]"
    >
      {/* Curved top edge mask matching the section above — flattens smoothly on scroll */}
      {showCurve ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-1px] right-0 left-0 z-[5] h-[40px] md:h-[64px] lg:h-[88px]"
        >
          <svg
            ref={curveRef}
            viewBox="0 0 1440 88"
            preserveAspectRatio="none"
            className="block h-full w-full origin-top will-change-transform"
          >
            <path d="M0,0 L1440,0 L1440,88 Q720,0 0,88 Z" fill={curveFill} />
          </svg>
        </div>
      ) : null}

      <div ref={mediaRef} className="pointer-events-none absolute inset-0 z-0 will-change-transform">
        <PhotoSlot prefix={bgPrefix} width={1152} height={864} sizes="100vw" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ backgroundColor: 'rgba(2, 26, 51, 0.72)' }}
      />

      <Container className="relative z-10 text-center">
        <div ref={contentRef}>
          <h2
            id="cta-heading"
            className="mx-auto max-w-[760px] text-balance text-white"
            style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
          >
            {HOME_CONTENT.cta.title}
          </h2>
          <p
            className="mx-auto mt-5 mb-0 max-w-[62ch] text-[var(--text-on-navy)]"
            style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}
          >
            {HOME_CONTENT.cta.body}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button variant="primary" to="/contact" icon className="w-full sm:w-auto">
              {HOME_CONTENT.cta.primaryLabel}
            </Button>
            {hasEmail ? (
              <Button variant="secondary" href={emailHref} className="w-full sm:w-auto">
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {HOME_CONTENT.cta.secondaryLabel}
              </Button>
            ) : (
              <Button variant="secondary" to="/contact" className="w-full sm:w-auto">
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {HOME_CONTENT.cta.secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
