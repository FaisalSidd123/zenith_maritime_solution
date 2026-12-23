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
import { hasPhoto, resolvePhotoSet } from '../../lib/photos'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const HERO_WEBP = import.meta.glob('../../assets/photos/h1-hero-*.webp', { eager: true, import: 'default' })
const HERO_PHOTO_FILTER = { filter: 'saturate(1.05) brightness(1.06) contrast(1.04)' }
const TRUST_ICONS = { Scale, Anchor, MapPin }

function findAsset(map, pattern) {
  const key = Object.keys(map).find((k) => k.includes(pattern))
  return key ? map[key] : null
}

/** Minimal rotating compass ring SVG (logo-style outer ring + bearing ticks, gold 28%). */
function CompassRingSvg({ className = '' }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5)
  return (
    <svg viewBox="0 0 520 520" fill="none" className={className} aria-hidden="true">
      <circle cx="260" cy="260" r="244" stroke="rgba(229,193,111,0.28)" strokeWidth="1.25" />
      <circle cx="260" cy="260" r="224" stroke="rgba(229,193,111,0.16)" strokeWidth="1" />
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
            stroke="rgba(229,193,111,0.28)"
            strokeWidth={isMajor ? 1.5 : 1.25}
          />
        )
      })}
    </svg>
  )
}

/**
 * Hero with layered composition inside Container:
 * - Zero flash / double run: starting state set pre-paint via `.js [data-hero-reveal]`
 *   and gsap.set inside useGSAP (layout effect). Entrance plays ONCE after intro + fonts.ready.
 * - Enhanced hero photo visibility (saturate 1.05, brightness 1.06, contrast 1.04),
 *   soft teal glow behind main image, crisp 22% borders, 28% gold compass ring.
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
  const mobileFrameRef = useRef(null)
  const glowRef = useRef(null)
  const playedRef = useRef(false)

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
  const secondarySet = useMemo(() => resolvePhotoSet(secondaryPrefix), [secondaryPrefix])
  const secondaryMeta = IMAGE_META[secondaryPrefix]

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const lines = section.querySelectorAll('[data-hero-line]')
      const fades = section.querySelectorAll('[data-hero-fade]')
      const revealNodes = section.querySelectorAll('[data-hero-reveal]')

      if (reducedMotion) {
        gsap.set(revealNodes, { opacity: 1, x: 0, y: 0, clearProps: 'transform,clipPath' })
        gsap.set(lines, { opacity: 1, yPercent: 0, clearProps: 'transform' })
        if (entranceScaleRef.current) gsap.set(entranceScaleRef.current, { scale: 1 })
        if (driftRef.current) gsap.set(driftRef.current, { scale: 1, xPercent: 0 })
        return
      }

      // Establish exact starting state synchronously before first paint (only if not yet played)
      if (!playedRef.current) {
        gsap.set(fades, { opacity: 0, y: 16 })
        gsap.set(lines, { opacity: 0, yPercent: 108 })
        if (mainFrameRef.current) {
          gsap.set(mainFrameRef.current, { opacity: 0, clipPath: 'inset(0% 100% 0% 0% round 24px)' })
        }
        if (mobileFrameRef.current) {
          gsap.set(mobileFrameRef.current, { opacity: 0 })
        }
        if (entranceScaleRef.current) gsap.set(entranceScaleRef.current, { scale: 1.15 })
        if (cardBRef.current) gsap.set(cardBRef.current, { opacity: 0, x: -32 })
        if (cardCRef.current) gsap.set(cardCRef.current, { opacity: 0, y: -28 })
        if (ringFadeRef.current) gsap.set(ringFadeRef.current, { opacity: 0 })
        if (glowRef.current) gsap.set(glowRef.current, { opacity: 0 })
      }

      // Ambient continuous loops (always safe inside useGSAP scope)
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

      const spinTween = ringSpinRef.current
        ? gsap.to(ringSpinRef.current, {
            rotation: 360,
            duration: 90,
            repeat: -1,
            ease: 'none',
            transformOrigin: 'center center',
          })
        : null

      if (!ready || playedRef.current) {
        return () => {
          driftTween?.kill()
          floatB?.kill()
          floatC?.kill()
          spinTween?.kill()
        }
      }

      let cancelled = false
      let tl = null

      const playEntrance = () => {
        if (cancelled || playedRef.current) return
        playedRef.current = true

        tl = gsap.timeline({ defaults: { ease: EASE.helmGsap } })

        tl.to(
          fades,
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, clearProps: 'transform' },
          0.02
        )
        tl.to(
          lines,
          { opacity: 1, yPercent: 0, duration: 0.82, stagger: 0.09, clearProps: 'transform' },
          0.06
        )

        if (mainFrameRef.current) {
          tl.to(
            mainFrameRef.current,
            {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 1.0,
              ease: EASE.tideGsap,
              clearProps: 'clipPath',
            },
            0.08
          )
        }
        if (mobileFrameRef.current) {
          tl.to(mobileFrameRef.current, { opacity: 1, duration: 0.75, ease: EASE.helmGsap }, 0.14)
        }
        if (mobileMediaRef.current) {
          tl.fromTo(
            mobileMediaRef.current,
            { scale: 1.12 },
            { scale: 1, duration: 1.15, ease: EASE.helmGsap },
            0.14
          )
        }
        if (entranceScaleRef.current) {
          tl.to(entranceScaleRef.current, { scale: 1, duration: 1.3, ease: EASE.helmGsap }, 0.08)
        }
        if (cardBRef.current) {
          tl.to(
            cardBRef.current,
            { opacity: 1, x: 0, duration: 0.78, ease: EASE.helmGsap, clearProps: 'transform' },
            0.38
          )
        }
        if (cardCRef.current) {
          tl.to(
            cardCRef.current,
            { opacity: 1, y: 0, duration: 0.78, ease: EASE.helmGsap, clearProps: 'transform' },
            0.4
          )
        }
        if (glowRef.current) {
          tl.to(glowRef.current, { opacity: 1, duration: 1.2, ease: 'power2.out' }, 0.45)
        }
        if (ringFadeRef.current) {
          tl.to(ringFadeRef.current, { opacity: 1, duration: 1.05, ease: 'power2.out' }, 0.6)
        }
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(playEntrance)
      } else {
        playEntrance()
      }

      return () => {
        cancelled = true
        tl?.kill()
        driftTween?.kill()
        floatB?.kill()
        floatC?.kill()
        spinTween?.kill()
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
          {/* Left column: copy, CTAs, high-clarity trust line */}
          <div className="col-span-12 lg:col-span-6">
            <div data-hero-reveal data-hero-fade>
              <Eyebrow tone="dark" className="whitespace-nowrap">
                {HOME_CONTENT.hero.eyebrow}
              </Eyebrow>
            </div>

            <h1
              className="mt-5 font-display font-semibold tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(40px, 4.4vw, 64px)', lineHeight: 1.08 }}
            >
              <span className="block overflow-hidden pt-[0.04em] pb-[0.1em]">
                <span data-hero-reveal data-hero-line className="block">
                  {HOME_CONTENT.hero.headlineLine1}
                </span>
              </span>
              <span className="block overflow-hidden pt-[0.04em] pb-[0.1em]">
                <span data-hero-reveal data-hero-line className="block text-[var(--gold-light)]">
                  {HOME_CONTENT.hero.headlineLine2}
                </span>
              </span>
            </h1>

            <p
              data-hero-reveal
              data-hero-fade
              className="mt-5 mb-0 max-w-[49ch] text-[17px] leading-[1.58] text-[var(--text-on-navy)]"
            >
              {HOME_CONTENT.hero.supporting}
            </p>

            <div
              data-hero-reveal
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
              data-hero-reveal
              data-hero-fade
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 font-body text-[15px] font-medium text-white/[0.86]"
            >
              {HOME_CONTENT.hero.trustItems.map((item, idx) => {
                const Icon = TRUST_ICONS[item.icon] || Anchor
                return (
                  <span key={item.label} className="inline-flex items-center gap-2">
                    {idx > 0 ? (
                      <span
                        aria-hidden="true"
                        className="mr-3 h-1 w-1 shrink-0 rounded-full bg-[var(--gold-light)]"
                      />
                    ) : null}
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--gold-light)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                )
              })}
            </div>
          </div>

          {/* Right column: Desktop & tablet layered composition */}
          <div className="col-span-12 hidden md:flex md:justify-center lg:col-span-6 lg:justify-end">
            <div className="relative md:origin-center md:scale-[0.9] lg:scale-100">
              {/* Soft teal light glow (~120% of image size) centred behind main image */}
              <div
                ref={glowRef}
                data-hero-reveal
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-[calc(50%-14px)] z-0 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background:
                    'radial-gradient(closest-side, rgba(96,158,181,0.35), transparent)',
                }}
              />

              {/* D) Rotating 520px compass ring behind top-left of main image (gold 28%) */}
              <div
                ref={ringFadeRef}
                data-hero-reveal
                aria-hidden="true"
                className="pointer-events-none absolute -top-[140px] -left-[180px] z-[1] h-[520px] w-[520px]"
              >
                <div ref={ringSpinRef} className="h-full w-full will-change-transform">
                  <CompassRingSvg className="block h-full w-full" />
                </div>
              </div>

              {/* A) Main 4:5 vessel image, bright un-darkened hero treatment */}
              <div className="relative z-10 mr-[28px]">
                <div
                  ref={mainFrameRef}
                  data-hero-reveal
                  className="relative overflow-hidden rounded-[24px] border border-white/[0.22] bg-[var(--navy)] aspect-[4/5] h-[min(66svh,580px)] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)]"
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
                          className="h-full w-full object-cover"
                          style={{ objectPosition: heroMeta?.focus || '88% 49%', ...HERO_PHOTO_FILTER }}
                        />
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* B) Secondary deck photo card overlapping bottom-left */}
                <div
                  ref={cardBRef}
                  data-hero-reveal
                  className="absolute bottom-[40px] -left-[40px] z-20 xl:-left-[56px]"
                >
                  <div
                    ref={cardBFloatRef}
                    className="relative h-[170px] w-[230px] overflow-hidden rounded-[16px] border border-white/[0.22] bg-[var(--navy)] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)] will-change-transform"
                  >
                    {secondarySet?.src ? (
                      <img
                        src={secondarySet.src}
                        srcSet={secondarySet.srcSet || undefined}
                        sizes="230px"
                        width={460}
                        height={340}
                        alt={secondaryMeta?.alt || 'Marine surveyor conducting onboard inspection'}
                        loading="eager"
                        className="h-full w-full object-cover object-top"
                        style={HERO_PHOTO_FILTER}
                      />
                    ) : null}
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
                data-hero-reveal
                className="absolute top-[32px] right-0 z-30"
              >
                <div
                  ref={cardCFloatRef}
                  className="rounded-[14px] border border-white/[0.22] bg-[rgba(4,41,80,0.6)] px-[18px] py-4 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.5)] backdrop-blur-[16px] will-change-transform"
                >
                  <div className="whitespace-nowrap font-body text-[15px] font-semibold text-white tabular-nums">
                    3 divisions · 42 services
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-[var(--gold-light)]/85 px-2.5 py-1 font-body text-[11px] font-semibold leading-none tracking-[0.08em] text-[var(--gold-light)] uppercase">
                      Onboard
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[var(--teal)]/90 px-2.5 py-1 font-body text-[11px] font-semibold leading-none tracking-[0.08em] text-[#7AD2EE] uppercase">
                      Remote
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile (<768px): full-width 4:3 image with card C overlapping bottom-right */}
          <div className="col-span-12 md:hidden">
            <div
              ref={mobileFrameRef}
              data-hero-reveal
              className="relative overflow-hidden rounded-[20px] border border-white/[0.22] bg-[var(--navy)] aspect-[4/3] shadow-[0_28px_60px_-20px_rgba(0,0,0,0.55)]"
            >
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
                    className="h-full w-full object-cover"
                    style={{ objectPosition: heroMeta?.mobileFocus || '88% 49%', ...HERO_PHOTO_FILTER }}
                  />
                ) : null}
              </div>

              <div className="absolute right-3 bottom-3 rounded-[12px] border border-white/[0.22] bg-[rgba(4,41,80,0.68)] px-3.5 py-2.5 backdrop-blur-[14px]">
                <div className="whitespace-nowrap font-body text-[13px] font-semibold text-white tabular-nums">
                  3 divisions · 42 services
                </div>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="inline-flex items-center rounded-full border border-[var(--gold-light)]/85 px-2 py-0.5 font-body text-[10px] font-semibold leading-none tracking-[0.08em] text-[var(--gold-light)] uppercase">
                    Onboard
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--teal)]/90 px-2 py-0.5 font-body text-[10px] font-semibold leading-none tracking-[0.08em] text-[#7AD2EE] uppercase">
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
