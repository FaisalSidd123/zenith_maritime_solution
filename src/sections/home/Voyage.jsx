import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { HOME_CONTENT } from '../../content/home'
import { IMAGE_META } from '../../content/images'
import { SITE } from '../../content/site'
import { hasPhoto, resolvePhotoSet } from '../../lib/photos'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/*
 * "The ZEMS standard" scroll story.
 *
 * Desktop (>= 1024px, motion allowed): 300vh section with a 100svh sticky panel.
 *   A  Light opening on chart background: centred headline + three division photos.
 *   B  The middle photo (ship's bridge) opens evenly into full screen while the side
 *      photos slide away; the camera slowly pushes forward through the bridge windows.
 *      "Every decision needs evidence." rises in, bottom left.
 *   C  The overlay deepens; compass needle settles on north; the statement reveals
 *      word by word, then the closing line and button.
 * Tablet, mobile and reduced motion: a stacked, unpinned version of the same content.
 *
 * The section has a rounded top edge that rises over the dark hero, so the two
 * sections are clearly separated.
 */

const FEATURE_PREFIX = hasPhoto('d3-voyage') ? 'd3-voyage' : 'h1-hero'

const TILES = [
  { key: 'left', prefix: 'd1-surveying', label: 'Onboard surveys' },
  { key: 'feature', prefix: FEATURE_PREFIX, label: 'Voyage performance' },
  { key: 'right', prefix: 'd2-assurance', label: 'Remote assurance' },
]

const TILE_SIZE = { height: 'min(34vh, 300px)', aspectRatio: '16 / 11' }

function Photo({ prefix, sizes, alt, className = '', style, eager = false }) {
  const set = resolvePhotoSet(prefix)
  if (!set?.src) return null
  const meta = IMAGE_META[prefix]
  return (
    <img
      src={set.src}
      srcSet={set.srcSet || undefined}
      sizes={sizes}
      width={1400}
      height={1050}
      alt={alt ?? meta?.alt ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-full w-full object-cover ${className}`.trim()}
      style={{ objectPosition: meta?.focus || '50% 50%', filter: 'saturate(1.04) contrast(1.04)', ...style }}
    />
  )
}

function TileCaption({ children }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: 'linear-gradient(180deg, rgba(2,26,51,0) 0%, rgba(2,26,51,0.78) 100%)' }}
      />
      <span className="absolute bottom-4 left-5 font-body text-[14px] font-semibold tracking-[0.01em] text-white">
        {children}
      </span>
    </>
  )
}

/** Small compass with a needle that settles on north. */
function CompassMark({ needleRef }) {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15)
  return (
    <div className="relative flex h-[60px] w-[60px] items-center justify-center">
      <svg viewBox="0 0 64 64" fill="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="32" cy="32" r="29" stroke="var(--gold)" strokeWidth="1.25" opacity="0.9" />
        {ticks.map((deg) => {
          const major = deg % 90 === 0
          const rad = ((deg - 90) * Math.PI) / 180
          const r1 = major ? 23 : 26
          return (
            <line
              key={deg}
              x1={32 + r1 * Math.cos(rad)}
              y1={32 + r1 * Math.sin(rad)}
              x2={32 + 29 * Math.cos(rad)}
              y2={32 + 29 * Math.sin(rad)}
              stroke="var(--gold-light)"
              strokeWidth={major ? 1.4 : 0.75}
              opacity={major ? 0.95 : 0.45}
            />
          )
        })}
        <g ref={needleRef}>
          <polygon points="32,7 35,15 29,15" fill="var(--gold-light)" />
          <polygon points="32,57 34.5,49 29.5,49" fill="var(--teal-soft)" opacity="0.75" />
        </g>
      </svg>
      <img src={SITE.logos.iconDark} alt="" width={30} height={25} className="relative z-10 h-6 w-auto object-contain" />
    </div>
  )
}

/** The final statement, split into words so they can reveal one by one. */
function Statement({ wordAttr }) {
  const v = HOME_CONTENT.voyage
  const line1 = v.line1.split(' ')
  const line2 = v.line2Prefix.trim().split(' ')
  const word = (text, key, accent = false) => (
    <span key={key} className="inline-block overflow-hidden pt-[0.06em] pb-[0.14em] align-top">
      <span
        {...{ [wordAttr]: '' }}
        className={`inline-block ${accent ? 'text-[var(--gold-light)]' : ''}`.trim()}
      >
        {text}
      </span>
    </span>
  )
  return (
    <h2
      className="m-0 font-display font-medium text-white"
      style={{ fontSize: 'clamp(36px, 4.8vw, 80px)', lineHeight: 1.1, letterSpacing: '-0.03em' }}
    >
      <span className="flex flex-wrap justify-center gap-x-[0.26em]">
        {line1.map((w, i) => word(w, `a${i}`))}
      </span>
      <span className="flex flex-wrap justify-center gap-x-[0.26em]">
        {line2.map((w, i) => word(w, `b${i}`))}
        {word(v.line2Accent, 'accent', true)}
      </span>
    </h2>
  )
}

export function Voyage() {
  const reducedMotion = useReducedMotion()
  const v = HOME_CONTENT.voyage

  const sectionRef = useRef(null)
  const panelRef = useRef(null)
  const introRef = useRef(null)
  const leftTileRef = useRef(null)
  const rightTileRef = useRef(null)
  const featureSlotRef = useRef(null)
  const featureCaptionRef = useRef(null)
  const mediaRef = useRef(null)
  const mediaScaleRef = useRef(null)
  const overlayRef = useRef(null)
  const deepenRef = useRef(null)
  const stageBRef = useRef(null)
  const stageCRef = useRef(null)
  const needleRef = useRef(null)
  const stackedRef = useRef(null)
  const mobileNeedleRef = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return undefined
      const mm = gsap.matchMedia()

      // Desktop: pinned story
      mm.add('(min-width: 1024px)', () => {
        const panel = panelRef.current
        const slot = featureSlotRef.current
        const media = mediaRef.current
        if (!panel || !slot || !media) return undefined

        const slotInset = () => {
          const p = panel.getBoundingClientRect()
          const s = slot.getBoundingClientRect()
          const top = Math.max(0, Math.round(s.top - p.top))
          const left = Math.max(0, Math.round(s.left - p.left))
          const right = Math.max(0, Math.round(p.right - s.right))
          const bottom = Math.max(0, Math.round(p.bottom - s.bottom))
          return `inset(${top}px ${right}px ${bottom}px ${left}px round 20px)`
        }

        const stageBLines = panel.querySelectorAll('[data-vb-line]')
        const stageBSub = panel.querySelector('[data-vb-sub]')
        const words = panel.querySelectorAll('[data-vc-word]')
        const endItems = panel.querySelectorAll('[data-vc-end]')

        gsap.set(media, { clipPath: slotInset() })
        gsap.set(overlayRef.current, { opacity: 0 })
        gsap.set(deepenRef.current, { opacity: 0 })
        gsap.set([stageBRef.current, stageCRef.current], { autoAlpha: 0 })
        gsap.set(stageBLines, { yPercent: 110 })
        gsap.set(stageBSub, { opacity: 0, y: 20 })
        gsap.set(words, { yPercent: 110 })
        gsap.set(endItems, { opacity: 0, y: 20 })
        gsap.set(needleRef.current, { rotation: -150, svgOrigin: '32 32' })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        // Total length 10 units; positions below are on that scale.
        tl.to({}, { duration: 10 }, 0)

        // Slow camera push through the bridge windows, across the whole story
        tl.fromTo(mediaScaleRef.current, { scale: 1 }, { scale: 1.14, duration: 8.8 }, 1.2)

        // A -> B: opening layout clears, middle photo opens evenly to full screen
        tl.to(introRef.current, { y: -60, opacity: 0, duration: 1.4, ease: 'power1.in' }, 1.2)
        tl.to(featureCaptionRef.current, { opacity: 0, duration: 0.5 }, 1.2)
        tl.to(leftTileRef.current, { xPercent: -45, opacity: 0, duration: 1.8, ease: 'power1.in' }, 1.2)
        tl.to(rightTileRef.current, { xPercent: 45, opacity: 0, duration: 1.8, ease: 'power1.in' }, 1.2)
        tl.fromTo(
          media,
          { clipPath: () => slotInset() },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 3, ease: 'power2.inOut' },
          1.2
        )
        tl.to(overlayRef.current, { opacity: 1, duration: 1.4 }, 3.4)

        // B: "Every decision needs evidence."
        tl.set(stageBRef.current, { autoAlpha: 1 }, 4.4)
        tl.to(stageBLines, { yPercent: 0, duration: 1.1, stagger: 0.3, ease: 'power2.out' }, 4.4)
        tl.to(stageBSub, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 5.1)
        tl.to(stageBRef.current, { autoAlpha: 0, y: -40, duration: 0.8, ease: 'power1.in' }, 6.6)

        // C: statement
        tl.to(deepenRef.current, { opacity: 1, duration: 1 }, 6.8)
        tl.set(stageCRef.current, { autoAlpha: 1 }, 7.2)
        tl.to(needleRef.current, { rotation: 0, duration: 1.2, ease: 'power3.out' }, 7.2)
        tl.to(words, { yPercent: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, 7.5)
        tl.to(endItems, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out' }, 8.7)

        return () => tl.scrollTrigger?.kill()
      })

      // Tablet and mobile: simple reveals on the stacked layout
      mm.add('(max-width: 1023px)', () => {
        const root = stackedRef.current
        if (!root) return undefined
        const items = root.querySelectorAll('[data-vs-reveal]')
        const tweens = Array.from(items).map((el) =>
          gsap.from(el, {
            opacity: 0,
            y: 32,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
        )
        const needle = mobileNeedleRef.current
          ? gsap.from(mobileNeedleRef.current, {
              rotation: -150,
              svgOrigin: '32 32',
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: { trigger: mobileNeedleRef.current, start: 'top 85%', once: true },
            })
          : null
        return () => {
          tweens.forEach((t) => t.scrollTrigger?.kill())
          needle?.scrollTrigger?.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  /* ---------- Stacked version (tablet, mobile, reduced motion) ---------- */
  const stacked = (
    <div ref={stackedRef} className={reducedMotion ? 'block' : 'lg:hidden'}>
      <Container className="pt-[88px] pb-[64px] text-center md:pt-[104px]">
        <div data-vs-reveal>
          <Eyebrow tone="light">{v.eyebrow}</Eyebrow>
          <h2
            className="mx-auto mt-5 font-display font-semibold text-[var(--navy)]"
            style={{ fontSize: 'clamp(34px, 6vw, 60px)', lineHeight: 1.08, letterSpacing: '-0.025em' }}
          >
            {v.stage1Title}
          </h2>
          <p className="mx-auto mt-5 mb-0 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--text-on-light-muted)]">
            {v.stage1Body}
          </p>
        </div>
        <ul data-vs-reveal className="m-0 mt-10 grid list-none grid-cols-3 gap-3 p-0 sm:gap-5">
          {TILES.map((t) => (
            <li key={t.key} className="relative aspect-[3/4] overflow-hidden rounded-[16px] bg-[var(--navy)] sm:aspect-[4/3]">
              <Photo prefix={t.prefix} sizes="33vw" alt="" />
              <TileCaption>{t.label}</TileCaption>
            </li>
          ))}
        </ul>
      </Container>

      <div className="relative overflow-hidden bg-[var(--abyss)] text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <Photo prefix={FEATURE_PREFIX} sizes="100vw" alt="" />
          <div className="absolute inset-0" style={{ background: 'rgba(2,26,51,0.82)' }} />
        </div>
        <Container className="relative flex flex-col items-center py-[96px] text-center md:py-[120px]">
          <div data-vs-reveal className="max-w-[640px]">
            <h3
              className="m-0 font-display font-semibold text-white"
              style={{ fontSize: 'clamp(28px, 4.6vw, 44px)', lineHeight: 1.12, letterSpacing: '-0.02em' }}
            >
              {v.stage2Line1} <span className="text-[var(--gold-light)]">{v.stage2Line2}</span>
            </h3>
            <p className="mx-auto mt-4 mb-0 text-[17px] leading-[1.6] text-white/80">{v.stage2Sub}</p>
          </div>
          <div data-vs-reveal className="mt-16 flex flex-col items-center">
            <CompassMark needleRef={mobileNeedleRef} />
            <div className="mt-7">
              <Statement wordAttr="data-vs-word" />
            </div>
            <p className="mx-auto mt-6 mb-0 max-w-[600px] text-[17px] leading-[1.6] text-white/75">{v.closing}</p>
            <div className="mt-8">
              <Button variant="primary" to="/contact" icon>
                {v.ctaLabel}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )

  return (
    <section
      ref={sectionRef}
      id="the-voyage"
      data-tone="chart"
      aria-labelledby="voyage-heading"
      className="relative z-10 -mt-10 overflow-clip rounded-t-[40px] bg-[var(--chart)] lg:rounded-t-[48px]"
    >
      <span id="voyage-heading" className="sr-only">
        {v.eyebrow}
      </span>

      {/* ---------- Desktop pinned story ---------- */}
      {!reducedMotion ? (
        <div className="relative hidden h-[300vh] lg:block">
          <div ref={panelRef} className="sticky top-0 h-[100svh] overflow-hidden">
            {/* Media layer (under the opening layout), clipped to the middle photo slot */}
            <div
              ref={mediaRef}
              className="absolute inset-0 z-10 bg-[var(--abyss)] will-change-[clip-path]"
              style={{ clipPath: 'inset(50% 50% 50% 50%)' }}
            >
              <div ref={mediaScaleRef} className="h-full w-full will-change-transform">
                <Photo prefix={FEATURE_PREFIX} sizes="100vw" alt="" />
              </div>
              <div
                ref={overlayRef}
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(2,26,51,0.2) 0%, rgba(2,26,51,0.45) 50%, rgba(2,26,51,0.9) 100%)',
                }}
              />
              <div ref={deepenRef} aria-hidden="true" className="absolute inset-0 bg-[rgba(2,26,51,0.7)]" />
            </div>

            {/* A: opening layout */}
            <Container className="relative z-20 flex h-full flex-col items-center justify-center pt-[88px] pb-[5vh] text-center">
              <div ref={introRef} className="flex flex-col items-center">
                <Eyebrow tone="light">{v.eyebrow}</Eyebrow>
                <h2
                  className="mt-5 font-display font-semibold text-[var(--navy)]"
                  style={{ fontSize: 'clamp(40px, 4.6vw, 72px)', lineHeight: 1.06, letterSpacing: '-0.025em' }}
                >
                  {v.stage1Title}
                </h2>
                <p className="mx-auto mt-5 mb-0 max-w-[56ch] text-[18px] leading-[1.6] text-[var(--text-on-light-muted)]">
                  {v.stage1Body}
                </p>
              </div>

              <div className="mt-[6vh] flex w-full items-center justify-center gap-6">
                <div
                  ref={leftTileRef}
                  className="relative shrink-0 overflow-hidden rounded-[20px] bg-[var(--navy)] shadow-[0_30px_60px_-28px_rgba(2,26,51,0.45)]"
                  style={TILE_SIZE}
                >
                  <Photo prefix={TILES[0].prefix} sizes="30vw" alt="" />
                  <TileCaption>{TILES[0].label}</TileCaption>
                </div>

                {/* Middle slot: the media layer shows through here */}
                <div
                  ref={featureSlotRef}
                  className="relative shrink-0 rounded-[20px] shadow-[0_30px_60px_-28px_rgba(2,26,51,0.45)]"
                  style={TILE_SIZE}
                >
                  <div ref={featureCaptionRef} className="absolute inset-0 overflow-hidden rounded-[20px]">
                    <TileCaption>{TILES[1].label}</TileCaption>
                  </div>
                </div>

                <div
                  ref={rightTileRef}
                  className="relative shrink-0 overflow-hidden rounded-[20px] bg-[var(--navy)] shadow-[0_30px_60px_-28px_rgba(2,26,51,0.45)]"
                  style={TILE_SIZE}
                >
                  <Photo prefix={TILES[2].prefix} sizes="30vw" alt="" />
                  <TileCaption>{TILES[2].label}</TileCaption>
                </div>
              </div>
            </Container>

            {/* B: evidence line */}
            <div ref={stageBRef} className="pointer-events-none absolute inset-x-0 bottom-[14vh] z-30 text-white">
              <Container>
                <h3
                  className="m-0 max-w-[820px] font-display font-semibold"
                  style={{ fontSize: 'clamp(40px, 4.6vw, 76px)', lineHeight: 1.06, letterSpacing: '-0.025em' }}
                >
                  <span className="block overflow-hidden pt-[0.06em] pb-[0.14em]">
                    <span data-vb-line className="block">
                      {v.stage2Line1}
                    </span>
                  </span>
                  <span className="block overflow-hidden pt-[0.06em] pb-[0.14em]">
                    <span data-vb-line className="block text-[var(--gold-light)]">
                      {v.stage2Line2}
                    </span>
                  </span>
                </h3>
                <p data-vb-sub className="mt-5 mb-0 max-w-[52ch] text-[19px] leading-[1.6] text-white/80">
                  {v.stage2Sub}
                </p>
              </Container>
            </div>

            {/* C: statement */}
            <div ref={stageCRef} className="absolute inset-0 z-30 flex items-center justify-center py-[12vh] text-white">
              <Container className="flex flex-col items-center text-center">
                <CompassMark needleRef={needleRef} />
                <div className="mt-8">
                  <Statement wordAttr="data-vc-word" />
                </div>
                <p data-vc-end className="mx-auto mt-7 mb-0 max-w-[640px] text-[19px] leading-[1.6] text-white/[0.78]">
                  {v.closing}
                </p>
                <div data-vc-end className="mt-9">
                  <Button variant="primary" to="/contact" icon>
                    {v.ctaLabel}
                  </Button>
                </div>
              </Container>
            </div>
          </div>
        </div>
      ) : null}

      {stacked}
    </section>
  )
}
