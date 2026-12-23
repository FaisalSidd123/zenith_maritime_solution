import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { Card } from '../../components/ui/Card'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * v2 Section 05: How we work.
 * Desktop connector line draws left-to-right over 1.2s on reveal (not scrubbed);
 * each circle fills gold via inner scale layer as the line reaches it, then its card fades up.
 */
export function Process() {
  const sectionRef = useRef(null)
  const desktopWrapRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useSectionReveal(sectionRef)

  useGSAP(
    () => {
      const wrap = desktopWrapRef.current
      if (!wrap) return

      const line = wrap.querySelector('[data-process-line]')
      const fills = wrap.querySelectorAll('[data-process-fill]')
      const numDark = wrap.querySelectorAll('[data-process-num-dark]')
      const numLight = wrap.querySelectorAll('[data-process-num-light]')
      const cards = wrap.querySelectorAll('[data-process-card]')

      if (reducedMotion) {
        if (line) gsap.set(line, { scaleX: 1 })
        gsap.set(fills, { scale: 1 })
        gsap.set(numLight, { opacity: 0 })
        gsap.set(numDark, { opacity: 1 })
        gsap.set(cards, { opacity: 1, y: 0 })
        return
      }

      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: wrap, start: 'top 78%', once: true },
        })
        if (line) {
          tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: EASE.tideGsap }, 0)
        }
        const delays = [0.02, 0.36, 0.72, 1.05]
        delays.forEach((delay, idx) => {
          if (fills[idx]) {
            tl.fromTo(fills[idx], { scale: 0 }, { scale: 1, duration: 0.32, ease: EASE.helmGsap }, delay)
          }
          if (numLight[idx]) {
            tl.fromTo(numLight[idx], { opacity: 1 }, { opacity: 0, duration: 0.2 }, delay)
          }
          if (numDark[idx]) {
            tl.fromTo(numDark[idx], { opacity: 0 }, { opacity: 1, duration: 0.22 }, delay + 0.04)
          }
          if (cards[idx]) {
            tl.fromTo(
              cards[idx],
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.65, ease: EASE.helmGsap, clearProps: 'transform' },
              delay + 0.08
            )
          }
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <Section ref={sectionRef} tone="chart" id="how-we-work" aria-labelledby="s05-heading">
      <Container>
        <SectionHeader
          label={HOME_CONTENT.process.eyebrow}
          title={HOME_CONTENT.process.title}
          intro={HOME_CONTENT.process.intro}
          tone="light"
          headingId="s05-heading"
        />

        <div ref={desktopWrapRef} className="relative hidden lg:block">
          {/* Line runs from the centre of the first circle to the centre of the last one.
              Circles sit at the left edge of each column (4 columns, 24px gaps). */}
          <div
            aria-hidden="true"
            className="absolute top-[20px] left-[20px] h-[1.5px] bg-[var(--gold)]/20"
            style={{ right: 'calc((100% - 72px) / 4 - 20px)' }}
          />
          <div
            data-process-line
            aria-hidden="true"
            className="absolute top-[20px] left-[20px] h-[1.5px] origin-left bg-[var(--gold)] will-change-transform"
            style={{ right: 'calc((100% - 72px) / 4 - 20px)' }}
          />
          <div className="grid grid-cols-4 items-stretch gap-6">
            {HOME_CONTENT.process.steps.map((step) => (
              <div key={step.number} className="flex h-full flex-col items-start">
                <div
                  data-process-circle
                  className="relative z-10 mb-6 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-[var(--gold)] bg-[var(--white)] font-display text-[14px] font-semibold tabular-nums"
                >
                  <span
                    data-process-fill
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[var(--gold)] will-change-transform"
                  />
                  <span data-process-num-light className="relative z-10 text-[var(--gold-ink)]">
                    {step.number}
                  </span>
                  <span data-process-num-dark className="absolute inset-0 z-20 flex items-center justify-center text-[var(--abyss)]">
                    {step.number}
                  </span>
                </div>
                <Card tone="white" data-process-card className="w-full flex-1 text-left">
                  <h3 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                    {step.title}
                  </h3>
                  <p className="mt-2.5 mb-0 text-[15px] leading-[1.55] text-[var(--text-on-light-muted)]">
                    {step.body}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="relative space-y-4 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-[19px] w-[1.5px] bg-[var(--gold)]/35"
          />
          {HOME_CONTENT.process.steps.map((step) => (
            <div key={step.number} data-reveal-item className="relative flex items-start gap-4">
              <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[var(--gold)] bg-[var(--white)] font-display text-[14px] font-semibold text-[var(--gold-ink)] tabular-nums">
                {step.number}
              </div>
              <Card tone="white" className="flex-1 p-5">
                <h3 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                  {step.title}
                </h3>
                <p className="mt-2 mb-0 text-[15px] leading-[1.55] text-[var(--text-on-light-muted)]">
                  {step.body}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
