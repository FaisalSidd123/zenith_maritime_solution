import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { HOME_CONTENT } from '../../content/home'
import { isConfirmed, PLACEHOLDERS } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * v2 Section 08: From our CEO.
 * Pull quote words fade from 0.2 to 1 opacity with a short stagger, once.
 */
export function CeoNote() {
  const sectionRef = useRef(null)
  const quoteRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const showName = isConfirmed(PLACEHOLDERS.ceoName)
  const quoteWords = HOME_CONTENT.ceoNote.leadSentence.split(' ')

  useSectionReveal(sectionRef)

  useGSAP(
    () => {
      const q = quoteRef.current
      if (!q) return
      const words = q.querySelectorAll('[data-quote-word]')
      if (!words.length) return

      if (reducedMotion) {
        gsap.set(words, { opacity: 1 })
        return
      }

      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          duration: 0.55,
          stagger: 0.055,
          ease: EASE.helmGsap,
          scrollTrigger: { trigger: q, start: 'top 80%', once: true },
        }
      )
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <Section ref={sectionRef} tone="white" id="ceo-note" aria-labelledby="s08-heading">
      <Container>
        <SectionHeader
          label={HOME_CONTENT.ceoNote.eyebrow}
          align="center"
          tone="light"
          className="mb-6 lg:mb-8"
        />

        <div className="mx-auto max-w-[760px] text-center">
          <blockquote
            ref={quoteRef}
            id="s08-heading"
            className="m-0 font-display font-semibold tracking-[-0.02em] text-[var(--navy)]"
            style={{ fontSize: 'clamp(26px, 2.6vw, 38px)', lineHeight: 1.2 }}
          >
            &ldquo;
            {quoteWords.map((word, idx) => (
              <span key={`${word}-${idx}`} data-quote-word className="inline-block">
                {word}
                {idx < quoteWords.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
            &rdquo;
          </blockquote>

          <p data-reveal-intro className="mx-auto mt-6 mb-0 max-w-[680px] text-[19px] leading-[1.6] text-[var(--text-on-light-muted)]">
            {HOME_CONTENT.ceoNote.restParagraph}
          </p>

          <div data-reveal-item className="mt-8 flex flex-col items-center gap-3">
            <div className="font-body text-[15px] font-semibold text-[var(--navy)]">
              {showName ? `${PLACEHOLDERS.ceoName} · ` : ''}
              {HOME_CONTENT.ceoNote.attribution}
            </div>
            <Link
              to="/about#ceo-message"
              className="zems-link font-body text-[15px] font-semibold text-[var(--teal-ink)] no-underline hover:text-[var(--navy)]"
            >
              <span>{HOME_CONTENT.ceoNote.cta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}
