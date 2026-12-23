import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { PhotoSlot } from '../../components/media/PhotoSlot'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

export function Commitment() {
  const sectionRef = useRef(null)
  const photoFrameRef = useRef(null)
  const photoScaleRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useSectionReveal(sectionRef)

  useGSAP(
    () => {
      const frame = photoFrameRef.current
      const imgWrap = photoScaleRef.current
      if (!frame || !imgWrap) return

      if (reducedMotion) {
        gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0% round 16px)' })
        gsap.set(imgWrap, { scale: 1 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: frame, start: 'top 82%', once: true },
      })
      tl.fromTo(
        frame,
        { clipPath: 'inset(100% 0% 0% 0% round 16px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          duration: 1.2,
          ease: EASE.helmGsap,
          clearProps: 'clipPath',
        },
        0
      )
      tl.fromTo(
        imgWrap,
        { scale: 1.15 },
        { scale: 1, duration: 1.2, ease: EASE.helmGsap },
        0
      )
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <Section ref={sectionRef} tone="chart" id="commitment" aria-labelledby="s02-heading">
      <Container>
        <Grid className="items-start">
          <div className="order-2 col-span-12 mt-10 lg:order-1 lg:col-span-5 lg:mt-0">
            <figure className="m-0">
              <div
                ref={photoFrameRef}
                className="relative w-full overflow-hidden rounded-[16px] bg-[var(--navy-700)]"
                style={{ aspectRatio: '4/5' }}
              >
                <div ref={photoScaleRef} className="h-full w-full will-change-transform">
                  <PhotoSlot
                    prefix="c2-commitment"
                    width={864}
                    height={1152}
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 font-body text-[13px] leading-snug text-[var(--ink)]/60">
                {HOME_CONTENT.commitment.caption}
              </figcaption>
            </figure>
          </div>

          <div className="order-1 col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7">
            <div data-reveal-eyebrow>
              <Eyebrow tone="light">{HOME_CONTENT.commitment.eyebrow}</Eyebrow>
            </div>
            <div className="mt-5 overflow-hidden pb-[0.06em]">
              <h2
                id="s02-heading"
                data-reveal-title
                className="text-balance text-[var(--navy)]"
                style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
              >
                {HOME_CONTENT.commitment.title}
              </h2>
            </div>
            <p data-reveal-intro className="mt-6 text-[19px] leading-[1.6] text-[var(--navy)]">
              {HOME_CONTENT.commitment.intro}
            </p>
            <p data-reveal-intro className="mt-4 text-[17px] leading-[1.65] text-[var(--text-on-light-muted)]">
              {HOME_CONTENT.commitment.body}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              {HOME_CONTENT.commitment.pillars.map((pillar) => (
                <div key={pillar.number} data-reveal-item className="border-t-2 border-[var(--gold)] pt-4">
                  <span className="font-body text-[13px] font-semibold text-[var(--gold-ink)] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 text-[var(--navy)]" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[15px] leading-[1.55] text-[var(--text-on-light-muted)]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}
