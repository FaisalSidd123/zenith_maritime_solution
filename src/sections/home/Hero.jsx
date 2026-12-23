import { useMemo, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Anchor, MapPin, Scale } from 'lucide-react'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { Button } from '../../components/ui/Button'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { PhotoSlot } from '../../components/media/PhotoSlot'
import { HOME_CONTENT } from '../../content/home'
import { IMAGE_META } from '../../content/images'
import { hasPhoto } from '../../lib/photos'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const HERO_WEBP = import.meta.glob('../../assets/photos/h1-hero-*.webp', { eager: true, import: 'default' })
const TRUST_ICONS = { Scale, Anchor, MapPin }

function findAsset(map, pattern) {
  const key = Object.keys(map).find((k) => k.includes(pattern))
  return key ? map[key] : null
}

/** Minimal rotating compass ring SVG (logo-style outer ring + bearing ticks, gold 14%). */
function CompassRingSvg({ className = '' }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5)
  return (
    <svg viewBox="0 0 520 520" fill="none" className={className} aria-hidden="true">
      <circle cx="260" cy="260" r="244" stroke="rgba(229,193,111,0.14)" strokeWidth="1" />
      <circle cx="260" cy="260" r="224" stroke="rgba(229,193,111,0.08)" strokeWidth="1" />
      {ticks.map((deg) => {
        const isMajor = deg % 90 === 0
        const isMid = deg % 30 === 0
        const rad = ((deg - 90) * Math.PI) / 180
        const r1 = isMajor ? 222 : isMid ? 230 : 237
        const r2 = 244
        return (
          <line
            key={deg}
            x1={260 + r1 * Math.cos(rad)}
            y1={260 + r1 * Math.sin(rad)}
            x2={260 + r2 * Math.cos(rad)}
            y2={260 + r2 * Math.sin(rad)}
            stroke="rgba(229,193,111,0.14)"
            strokeWidth={isMajor ? 1.5 : isMid ? 1.1 : 0.75}
          />
        )
      })}
    </svg>
  )
}

/**
 * Hero with layered composition inside Container:
 * - Cols 1–6: copy, CTAs, trust line.
 * - Cols 7–12:
 *   A) Main 4:5 image (height min(66svh, 580px), radius 24px, aligned inside right edge minus 28px).
 *      Slow continuous drift inside frame (scale 1.08, xPercent -2% <-> 2%, 18s).
 *   B) Secondary deck card (230x170, radius 16px) overlapping bottom-left corner (56px left, 40px up).
 *   C) Floating glass info card ("3 divisions · 42 services", ONBOARD / REMOTE pills) top-right (+28px).
 *   D) Rotating 520px compass ring behind top-left of main image (90s/turn, gold 14%).
 */
export function Hero({ ready = true }) {
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const mainFrameRef = useRef(null)
  const entranceScaleRef = useRef(null)
  const driftRef = useRef(null)
  const cardBRef = useRef(null)
  const cardBFloatRef = useRef(null)
  const cardCRef = useRef(null)
  const cardCFloatRef = useRef(null)
  const ringFadeRef = useRef(null)
  const ringSpinRef = useRef(null)
  const mobileMediaRef = useRef(null)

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
  const secondaryPrefix = hasPhoto('c2-commitment') ? 'c2-commitment' : 'd3-voyage'

  useGSAP(
    () => {
      if (!ready) return
      const section = sectionRef.current
      if (!section) return

      const lines = section.querySelectorAll('[data-hero-line]')
      const fades = section.querySelectorAll('[data-hero-fade]')

      if (reducedMotion) {
        gsap.set([lines, fades], { opacity: 1, y: 0, clearProps: 'transform' })
        if (mainFrameRef.current) gsap.set(mainFrameRef.current, { clipPath: 'inset(0% 0% 0% 0% round 24px)' })
        if (entranceScaleRef.current) gsap.set(entranceScaleRef.current, { scale: 1 })
        if (driftRef.current) gsap.set(driftRef.current, { scale: 1, xPercent: 0 })
        if (cardBRef.current) gsap.set(cardBRef.current, { opacity: 1, x: 0 })
        if (cardCRef.current) gsap.set(cardCRef.current, { opacity: 1, y: 0 })
        if (ringFadeRef.current) gsap.set(ringFadeRef.current, { opacity: 1 })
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

      if (mainFrameRef.current) {
        tl.fromTo(
          mainFrameRef.current,
          { clipPath: 'inset(0% 100% 0% 0% round 24px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            duration: 1.05,
            ease: EASE.tideGsap,
            clearProps: 'clipPath',
          },
          0.1
        )
      }

      if (entranceScaleRef.current) {
        tl.fromTo(
          entranceScaleRef.current,
          { scale: 1.15 },
          { scale: 1, duration: 1.35, ease: EASE.helmGsap },
          0.1
        )
      }

      if (cardBRef.current) {
        tl.fromTo(
          cardBRef.current,
          { opacity: 0, x: -32 },
          { opacity: 1, x: 0, duration: 0.8, ease: EASE.helmGsap, clearProps: 'transform' },
          0.4
        )
      }

      if (cardCRef.current) {
        tl.fromTo(
          cardCRef.current,
          { opacity: 0, y: -28 },
          { opacity: 1, y: 0, duration: 0.8, ease: EASE.helmGsap, clearProps: 'transform' },
          0.42
        )
      }

      if (ringFadeRef.current) {
        tl.fromTo(
          ringFadeRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.1, ease: 'power2.out' },
          0.62
        )
      }

      // Subtle continuous drift inside the main image frame (scale 1.08, xPercent -2 <-> 2, 18s)
      const driftTween = driftRef.current
        ? gsap.fromTo(
            driftRef.current,
            { scale: 1.08, xPercent: -2 },
            {
              scale: 1.08,
              xPercent: 2,
              duration: 18,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          )
        : null

      // Gentle phase-shifted floats on cards B and C
      const floatB = cardBFloatRef.current
        ? gsap.fromTo(
            cardBFloatRef.current,
            { y: -6 },
            { y: 6, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          )
        : null

      const floatC = cardCFloatRef.current
        ? gsap.fromTo(
            cardCFloatRef.current,
            { y: 6 },
            { y: -6, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.2 }
          )
        : null

      // Slow compass ring rotation (90s per revolution)
      const spinTween = ringSpinRef.current
        ? gsap.to(ringSpinRef.current, {
            rotation: 360,
            duration: 90,
            repeat: -1,
            ease: 'none',
            transformOrigin: 'center center',
          })
        : null

      // Mobile image gentle scroll zoom
      const mobileTween = mobileMediaRef.current
        ? gsap.fromTo(
            mobileMediaRef.current,
            { scale: 1.12 },
            { scale: 1, duration: 1.2, ease: EASE.helmGsap }
          )
        : null

      return () => {
        tl.kill()
        driftTween?.kill()
        floatB?.kill()
        floatC?.kill()
        spinTween?.kill()
        mobileTween?.kill()
      }
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion] }
  )

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-tone="abyss"
      aria-label="Zenith Maritime Solutions overview"
      className="relative flex min-h-[680px] flex-col justify-center overflow-x-clip bg-[var(--abyss)] pt-[96px] pb-10 text-white lg:h-[100svh] lg:min-h-[680px] lg:max-h-[880px] lg:pb-8"
    >
      {/* Subtle radial navy glow behind text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 62% at 24% 52%, rgba(11, 55, 99, 0.45) 0%, rgba(2, 26, 51, 0) 72%)',
        }}
      />

      <Container className="relative z-10">
        <Grid className="items-center gap-y-10 lg:gap-y-0">
          {/* Left column: copy, CTAs, quiet trust line */}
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
              <span className="block overflow-hidden pt-[0.04em] pb-[0.1em]">
                <span data-hero-line className="block">
                  {HOME_CONTENT.hero.headlineLine1}
                </span>
              </span>
              <span className="block overflow-hidden pt-[0.04em] pb-[0.1em]">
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

          {/* Right column: Desktop & tablet layered composition */}
          <div className="col-span-12 hidden md:flex md:justify-center lg:col-span-6 lg:justify-end">
            <div className="relative md:scale-[0.9] md:origin-center lg:scale-100">
              {/* D) Rotating 520px compass ring behind top-left of main image */}
              <div
                ref={ringFadeRef}
                aria-hidden="true"
                className="pointer-events-none absolute -top-[140px] -left-[180px] z-0 h-[520px] w-[520px]"
              >
                <div ref={ringSpinRef} className="h-full w-full will-change-transform">
                  <CompassRingSvg className="block h-full w-full" />
                </div>
              </div>

              {/* A) Main 4:5 vessel image, leaving 28px on the right inside Container for card C */}
              <div className="relative z-10 mr-[28px]">
                <div
                  ref={mainFrameRef}
                  className="relative overflow-hidden rounded-[24px] bg-[var(--navy)] aspect-[4/5] h-[min(66svh,580px)] shadow-[0_32px_72px_-28px_rgba(0,0,0,0.65)]"
                >
                  <div ref={entranceScaleRef} className="h-full w-full will-change-transform">
                    <div ref={driftRef} className="h-full w-full will-change-transform">
                      {heroAssets.poster ? (
                        <img
                          src={heroAssets.poster}
                          srcSet={heroAssets.srcSet || undefined}
                          sizes="(max-width: 1023px) 60vw, 480px"
                          width={1344}
                          height={756}
                          alt={heroMeta?.alt || 'Aerial view of a commercial tanker moving across deep blue open water'}
                          fetchPriority="high"
                          className="zems-photo h-full w-full object-cover"
                          style={{ objectPosition: heroMeta?.focus || '88% 49%' }}
                        />
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* B) Secondary deck photo card overlapping bottom-left (-56px left on xl, 40px above bottom) */}
                <div
                  ref={cardBRef}
                  className="absolute bottom-[40px] -left-[40px] z-20 xl:-left-[56px]"
                >
                  <div
                    ref={cardBFloatRef}
                    className="relative h-[170px] w-[230px] overflow-hidden rounded-[16px] border border-white/[0.18] bg-[var(--navy)] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.5)] will-change-transform"
                  >
                    <PhotoSlot
                      prefix={secondaryPrefix}
                      width={460}
                      height={340}
                      sizes="230px"
                      className="object-top"
                      loading="eager"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                      style={{
                        background: 'linear-gradient(180deg, rgba(2,26,51,0) 0%, rgba(2,26,51,0.88) 100%)',
                      }}
                    />
                    <span className="absolute bottom-3 left-3.5 font-body text-[13px] font-semibold text-white">
                      Onboard attendance
                    </span>
                  </div>
                </div>
              </div>

              {/* C) Floating glass info card overlapping top-right (+28px outside image, inside Container) */}
              <div
                ref={cardCRef}
                className="absolute top-[32px] right-0 z-30"
              >
                <div
                  ref={cardCFloatRef}
                  className="rounded-[14px] border border-white/15 bg-[rgba(4,41,80,0.6)] px-[18px] py-4 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.45)] backdrop-blur-[16px] will-change-transform"
                >
                  <div className="whitespace-nowrap font-body text-[15px] font-semibold text-white tabular-nums">
                    3 divisions · 42 services
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-[var(--gold-light)]/75 px-2.5 py-1 font-body text-[11px] font-semibold leading-none tracking-[0.08em] text-[var(--gold-light)] uppercase">
                      Onboard
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[var(--teal)]/85 px-2.5 py-1 font-body text-[11px] font-semibold leading-none tracking-[0.08em] text-[#7AD2EE] uppercase">
                      Remote
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile (<768px): full-width 4:3 image with card C overlapping bottom-right */}
          <div className="col-span-12 md:hidden">
            <div className="relative overflow-hidden rounded-[20px] bg-[var(--navy)] aspect-[4/3]">
              <div ref={mobileMediaRef} className="h-full w-full will-change-transform">
                {heroAssets.poster ? (
                  <img
                    src={heroAssets.poster}
                    srcSet={heroAssets.srcSet || undefined}
                    sizes="100vw"
                    width={1344}
                    height={756}
                    alt={heroMeta?.alt || 'Aerial view of a commercial tanker moving across deep blue open water'}
                    fetchPriority="high"
                    className="zems-photo h-full w-full object-cover"
                    style={{ objectPosition: heroMeta?.mobileFocus || '88% 49%' }}
                  />
                ) : null}
              </div>

              <div className="absolute right-3 bottom-3 rounded-[12px] border border-white/15 bg-[rgba(4,41,80,0.68)] px-3.5 py-2.5 backdrop-blur-[14px]">
                <div className="whitespace-nowrap font-body text-[13px] font-semibold text-white tabular-nums">
                  3 divisions · 42 services
                </div>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="inline-flex items-center rounded-full border border-[var(--gold-light)]/75 px-2 py-0.5 font-body text-[10px] font-semibold leading-none tracking-[0.08em] text-[var(--gold-light)] uppercase">
                    Onboard
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--teal)]/85 px-2 py-0.5 font-body text-[10px] font-semibold leading-none tracking-[0.08em] text-[#7AD2EE] uppercase">
                    Remote
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  )
}
