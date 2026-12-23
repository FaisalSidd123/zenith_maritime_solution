import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Compass, Gauge, MapPin, ShieldCheck } from 'lucide-react'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { IconCircle } from '../../components/ui/IconCircle'
import { PhotoSlot } from '../../components/media/PhotoSlot'
import { hasPhoto } from '../../lib/photos'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const ICONS = { Compass, Gauge, ShieldCheck }

/**
 * Rebuilt Section 06: People and network (no world map).
 * Inside Container, 12 columns:
 * - Cols 1–6: photo frame (4:5 desktop, 4:3 mobile, radius 20px) using P1 if present, else d3-voyage.
 *   One small glass label bottom-left: "Headquartered in the United Kingdom".
 * - Cols 8–12: eyebrow, H2, network paragraph (max 62ch), 3 credential rows with hairlines.
 * Photo and text start at the exact same top line (items-start).
 */
export function People() {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const scaleRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const photoPrefix = hasPhoto('p1-bridge') ? 'p1-bridge' : 'd3-voyage'

  useSectionReveal(sectionRef)

  useGSAP(
    () => {
      const frame = frameRef.current
      const media = scaleRef.current
      if (!frame || !media) return

      if (reducedMotion) {
        gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0% round 20px)' })
        gsap.set(media, { scale: 1 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: frame, start: 'top 82%', once: true },
      })
      tl.fromTo(
        frame,
        { clipPath: 'inset(100% 0% 0% 0% round 20px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          duration: 1.2,
          ease: EASE.helmGsap,
          clearProps: 'clipPath',
        },
        0
      )
      tl.fromTo(
        media,
        { scale: 1.15 },
        { scale: 1, duration: 1.2, ease: EASE.helmGsap },
        0
      )
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <Section ref={sectionRef} tone="navy" id="people-network" aria-labelledby="s06-heading">
      <Container>
        <Grid className="items-start gap-y-10 lg:gap-y-0">
          <div className="order-2 col-span-12 lg:order-1 lg:col-span-6">
            <div
              ref={frameRef}
              className="relative w-full overflow-hidden rounded-[20px] bg-[var(--abyss)] aspect-[4/3] lg:aspect-[4/5]"
            >
              <div ref={scaleRef} className="h-full w-full will-change-transform">
                <PhotoSlot
                  prefix={photoPrefix}
                  width={1200}
                  height={1500}
                  sizes="(max-width: 1023px) 100vw, 48vw"
                />
              </div>

              <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-[10px] border border-white/15 bg-[var(--glass-badge)] px-4 py-2.5 text-[13px] font-medium text-white backdrop-blur-[14px]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--gold-light)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Headquartered in the United Kingdom</span>
              </div>
            </div>
          </div>

          <div className="order-1 col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8">
            <div data-reveal-eyebrow>
              <Eyebrow tone="dark">{HOME_CONTENT.people.eyebrow}</Eyebrow>
            </div>
            <div className="mt-5 overflow-hidden pb-[0.06em]">
              <h2
                id="s06-heading"
                data-reveal-title
                className="text-balance text-white"
                style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
              >
                {HOME_CONTENT.people.title}
              </h2>
            </div>

            <p
              data-reveal-intro
              className="mt-6 mb-0 max-w-[62ch] text-[17px] leading-[1.65] text-[var(--text-on-navy)]"
            >
              {HOME_CONTENT.people.body}
            </p>

            <ul className="mt-9 mb-0 list-none divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)] p-0">
              {HOME_CONTENT.people.credentials.map((cred) => {
                const Icon = ICONS[cred.icon] || Compass
                return (
                  <li key={cred.id} data-reveal-item className="flex items-start gap-4 py-5">
                    <IconCircle tone="dark">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </IconCircle>
                    <div>
                      <h3 className="m-0 text-white" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                        {cred.title}
                      </h3>
                      <p className="mt-1 mb-0 text-[15px] leading-[1.55] text-[var(--text-on-navy-muted)]">
                        {cred.detail}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}
