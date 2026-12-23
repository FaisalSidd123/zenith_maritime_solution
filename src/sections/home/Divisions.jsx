import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { Tag } from '../../components/ui/Tag'
import { PhotoSlot } from '../../components/media/PhotoSlot'
import { DIVISIONS } from '../../content/divisions'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const PHOTO_PREFIX = {
  'surveying-inspection': 'd1-surveying',
  'assurance-vetting': 'd2-assurance',
  'voyage-performance': 'd3-voyage',
}

/**
 * v2 Section 03: Three divisions (navy) with curved top edge rising out of the chart section.
 * The SVG arch flattens smoothly (scaleY 1 -> 0) as the section scrolls into view (scrub: 0.8).
 * Card images reveal with a bottom-up clip-path wipe + scale 1.15 -> 1; hover zooms img to 1.06.
 */
export function Divisions() {
  const sectionRef = useRef(null)
  const curveRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useSectionReveal(sectionRef, { start: 'top 76%' })

  useGSAP(
    () => {
      const section = sectionRef.current
      const curve = curveRef.current
      if (!section) return

      const frames = section.querySelectorAll('[data-div-img-frame]')
      const scales = section.querySelectorAll('[data-div-img-scale]')

      if (reducedMotion) {
        if (curve) gsap.set(curve, { scaleY: 0 })
        gsap.set(frames, { clipPath: 'inset(0% 0% 0% 0% round 12px)' })
        gsap.set(scales, { scale: 1 })
        return
      }

      if (curve) {
        gsap.fromTo(
          curve,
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

      frames.forEach((frame, idx) => {
        const imgScale = scales[idx]
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: 'top 84%', once: true },
        })
        tl.fromTo(
          frame,
          { clipPath: 'inset(100% 0% 0% 0% round 12px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 12px)',
            duration: 1.2,
            delay: idx * 0.08,
            ease: EASE.helmGsap,
            clearProps: 'clipPath',
          },
          0
        )
        if (imgScale) {
          tl.fromTo(
            imgScale,
            { scale: 1.15 },
            { scale: 1, duration: 1.2, delay: idx * 0.08, ease: EASE.helmGsap },
            0
          )
        }
      })
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <section
      ref={sectionRef}
      id="divisions"
      data-tone="navy"
      aria-labelledby="s03-heading"
      className="relative bg-[var(--navy)] text-white zems-section"
    >
      {/* Curved top edge rising cleanly out of the chart section above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-[calc(100%-1px)] left-0 z-10 h-[40px] md:h-[64px] lg:h-[88px]"
      >
        <svg
          ref={curveRef}
          viewBox="0 0 1440 88"
          preserveAspectRatio="none"
          className="block h-full w-full origin-bottom will-change-transform"
        >
          <path d="M0,88 Q720,0 1440,88 L1440,89 L0,89 Z" fill="var(--navy)" />
        </svg>
      </div>

      <Container>
        <SectionHeader
          label={HOME_CONTENT.divisions.eyebrow}
          title={HOME_CONTENT.divisions.title}
          intro={HOME_CONTENT.divisions.intro}
          tone="dark"
          headingId="s03-heading"
        />

        <Grid className="gap-y-4 md:gap-y-6">
          {DIVISIONS.map((div) => (
            <div key={div.id} data-reveal-item className="col-span-12 flex md:col-span-6 lg:col-span-4">
              <article className="group flex h-full w-full flex-col rounded-[var(--radius-card)] border border-[var(--line-dark)] bg-[var(--abyss)]/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                <div
                  data-div-img-frame
                  className="relative overflow-hidden rounded-[var(--radius-frame)] bg-[var(--navy-700)]"
                  style={{ aspectRatio: '16/10' }}
                >
                  <div data-div-img-scale className="h-full w-full will-change-transform">
                    <PhotoSlot
                      prefix={PHOTO_PREFIX[div.id]}
                      width={1152}
                      height={720}
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="absolute top-3 right-3">
                    <Tag
                      tone={div.mode === 'remote' ? 'teal' : 'gold'}
                      style={{ backgroundColor: 'rgba(2, 26, 51, 0.85)' }}
                    >
                      {div.modeLabel}
                    </Tag>
                  </div>
                </div>

                <div className="mt-6 flex flex-1 flex-col">
                  <span className="font-body text-[13px] font-semibold text-[var(--gold-light)] tabular-nums">
                    Division {div.number}
                  </span>
                  <h3
                    className="mt-2 min-h-[2.6em] text-white"
                    style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}
                  >
                    {div.name}
                  </h3>
                  <p className="mt-3 mb-0 line-clamp-3 text-[15px] leading-[1.55] text-[var(--text-on-navy)]">
                    {div.summary}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-[var(--line-dark)] pt-5">
                      <span className="text-[14px] text-[var(--text-on-navy-muted)] tabular-nums">
                        {div.services.length} services
                      </span>
                      <Link
                        to={`/services/${div.id}`}
                        className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--gold-light)] no-underline transition-colors hover:text-white"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </Grid>
      </Container>
    </section>
  )
}
