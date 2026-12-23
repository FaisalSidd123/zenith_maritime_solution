import { useMemo, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Anchor, MapPin, Scale } from 'lucide-react'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { Button } from '../../components/ui/Button'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { HOME_CONTENT } from '../../content/home'
import { IMAGE_META } from '../../content/images'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const HERO_WEBP = import.meta.glob('../../assets/photos/h1-hero-*.webp', { eager: true, import: 'default' })
const TRUST_ICONS = { Scale, Anchor, MapPin }

function findAsset(map, pattern) {
  const key = Object.keys(map).find((k) => k.includes(pattern))
  return key ? map[key] : null
}

/**
 * Clean contained hero:
 * - Strictly 100svh (min 680px, max 900px) on desktop so all copy, CTAs and trust line
 *   fit without scrolling at 1440x900 and 1366x768.
 * - Inside Container: 12-col grid, text cols 1–6, framed vessel image cols 7–12 (no bleed),
 *   radius 20px on all corners, vertically aligned against the text block (top gap <= 40px).
 */
export function Hero({ ready = true }) {
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const mediaRef = useRef(null)

  const heroAssets = useMemo(() => {
    const img800 = findAsset(HERO_WEBP, '800')
    const img1400 = findAsset(HERO_WEBP, '1400')
    const img2400 = findAsset(HERO_WEBP, '2400')
    const srcSet = [
      img800 ? `${img800} 800w` : null,
      img1400 ? `${img1400} 1400w` : null,
      img2400 ? `${img2400} 2400w` : null,
    ].filter(Boolean).join(', ')
    return { poster: img1400 || img2400 || img800 || null, srcSet: srcSet || null }
  }, [])

  const heroMeta = IMAGE_META['h1-hero']

  useGSAP(
    () => {
      if (!ready) return
      const section = sectionRef.current
      if (!section) return

      const lines = section.querySelectorAll('[data-hero-line]')
      const fades = section.querySelectorAll('[data-hero-fade]')
      const frame = frameRef.current
      const media = mediaRef.current

      if (reducedMotion) {
        gsap.set([lines, fades], { opacity: 1, y: 0, clearProps: 'transform' })
        if (frame) gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0% round 20px)' })
        if (media) gsap.set(media, { scale: 1 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: EASE.helmGsap } })

      tl.fromTo(
        fades,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, clearProps: 'transform' },
        0.04
      )
      tl.fromTo(
        lines,
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.09, clearProps: 'transform' },
        0.08
      )

      if (frame) {
        tl.fromTo(
          frame,
          { clipPath: 'inset(0% 100% 0% 0% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            duration: 1.05,
            ease: EASE.tideGsap,
            clearProps: 'clipPath',
          },
          0.1
        )
      }

      if (media) {
        tl.fromTo(
          media,
          { scale: 1.15 },
          { scale: 1, duration: 1.35, ease: EASE.helmGsap },
          0.1
        )

        gsap.fromTo(
          media,
          { scale: 1 },
          {
            scale: 1.06,
            ease: EASE.tideGsap,
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        )
      }

      return () => tl.kill()
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion] }
  )

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-tone="abyss"
      aria-label="Zenith Maritime Solutions overview"
      className="relative flex min-h-[680px] flex-col justify-center overflow-x-clip bg-[var(--abyss)] pt-[80px] pb-10 text-white lg:h-[100svh] lg:max-h-[900px] lg:min-h-[680px] lg:pb-6"
    >
      {/* One soft radial navy glow behind the text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 62% at 24% 52%, rgba(11, 55, 99, 0.45) 0%, rgba(2, 26, 51, 0) 72%)',
        }}
      />

      <Container className="relative z-10 py-6 lg:py-0">
        <Grid className="items-center gap-y-10 lg:gap-y-0">
          <div className="col-span-12 lg:col-span-6">
            <div data-hero-fade>
              <Eyebrow tone="dark" className="whitespace-nowrap">
                {HOME_CONTENT.hero.eyebrow}
              </Eyebrow>
            </div>

            <h1
              className="mt-5 font-display font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(40px, 4.4vw, 64px)', lineHeight: 1.08 }}
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block">
                  {HOME_CONTENT.hero.headlineLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block text-[var(--gold-light)]">
                  {HOME_CONTENT.hero.headlineLine2}
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-5 mb-0 max-w-[49ch] text-[17px] leading-[1.58] text-[var(--text-on-navy)]"
            >
              {HOME_CONTENT.hero.supporting}
            </p>

            <div
              data-hero-fade
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <Button variant="primary" to="/contact" icon className="w-full sm:w-auto">
                {HOME_CONTENT.hero.primaryCta}
              </Button>
              <Button variant="secondary" to="/services" className="w-full sm:w-auto">
                {HOME_CONTENT.hero.secondaryCta}
              </Button>
            </div>

            <div
              data-hero-fade
              className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-2 font-body text-[14px] text-white/64"
            >
              {HOME_CONTENT.hero.trustItems.map((item, idx) => {
                const Icon = TRUST_ICONS[item.icon] || Anchor
                return (
                  <span key={item.label} className="inline-flex items-center gap-1.5">
                    {idx > 0 ? (
                      <span aria-hidden="true" className="mr-1 text-white/35">
                        ·
                      </span>
                    ) : null}
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--gold-light)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                )
              })}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div
              ref={frameRef}
              className="relative w-full overflow-hidden rounded-[20px] bg-[var(--navy)] aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:h-[min(60svh,452px)]"
            >
              <div ref={mediaRef} className="h-full w-full will-change-transform">
                {heroAssets.poster ? (
                  <img
                    src={heroAssets.poster}
                    srcSet={heroAssets.srcSet || undefined}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    width={1344}
                    height={756}
                    alt={heroMeta?.alt || 'Aerial view of a commercial tanker moving across deep blue open water'}
                    fetchPriority="high"
                    className="zems-photo h-full w-full object-cover"
                    style={{ objectPosition: heroMeta?.focus || '96% 50%' }}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  )
}
