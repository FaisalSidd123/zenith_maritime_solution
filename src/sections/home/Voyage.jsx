import { useMemo, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { HOME_CONTENT } from '../../content/home'
import { IMAGE_META } from '../../content/images'
import { SITE } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const HERO_WEBP = import.meta.glob('../../assets/photos/h1-hero-*.webp', { eager: true, import: 'default' })
const HERO_VIDEO_MP4 = import.meta.glob('../../assets/photos/h1-hero.mp4', { eager: true, import: 'default' })

function findAsset(map, pattern) {
  const key = Object.keys(map).find((k) => k.includes(pattern))
  return key ? map[key] : null
}

/** ZEMS compass icon (56px) with animated needle settling to north. */
function CompassMark({ needleRef }) {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15)
  return (
    <div className="relative flex h-[56px] w-[56px] items-center justify-center">
      <svg viewBox="0 0 64 64" fill="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="32" cy="32" r="29" stroke="var(--gold)" strokeWidth="1.25" opacity="0.85" />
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
          <polygon points="32,6 35,14 29,14" fill="var(--gold-light)" />
          <polygon points="32,58 34.5,50 29.5,50" fill="var(--teal)" opacity="0.7" />
        </g>
      </svg>
      <img
        src={SITE.logos.iconDark}
        alt=""
        width={30}
        height={25}
        className="relative z-10 h-6 w-auto object-contain"
      />
    </div>
  )
}

/**
 * Expanding Window Scroll Story (single pinned/sticky section exception on the site).
 * Uses native CSS `position: sticky` inside a 320vh section (zero GSAP pin-spacer DOM mutations).
 *
 * - Stage 1 (0–35%): Rounded 38vw x 46vh window expands to fullscreen; intro line rises/fades out.
 * - Stage 2 (35–70%): Ship media pans xPercent -6 -> 6 & scales 1.12 -> 1.0; bottom gradient rises
 *   to 0.75; bottom-left headline rises line by line + subcopy.
 * - Stage 3 (70–100%): Overlay deepens to 0.82; Stage 2 fades out; compass icon needle rotates to
 *   north; word-by-word statement + closing line + Request a surveyor button appear.
 */
export function Voyage() {
  const sectionRef = useRef(null)
  const windowRef = useRef(null)
  const mediaRef = useRef(null)
  const overlayRef = useRef(null)
  const stage1Ref = useRef(null)
  const stage2Ref = useRef(null)
  const stage3Ref = useRef(null)
  const needleRef = useRef(null)
  const mobileWindowRef = useRef(null)
  const mobileMediaRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const assets = useMemo(() => {
    const img1400 = findAsset(HERO_WEBP, '1400')
    const img2400 = findAsset(HERO_WEBP, '2400')
    const img800 = findAsset(HERO_WEBP, '800')
    const mp4 = Object.values(HERO_VIDEO_MP4)[0] || null
    const srcSet = [
      img800 ? `${img800} 800w` : null,
      img1400 ? `${img1400} 1400w` : null,
      img2400 ? `${img2400} 2400w` : null,
    ].filter(Boolean).join(', ')
    return { poster: img2400 || img1400 || img800 || null, srcSet: srcSet || null, mp4 }
  }, [])

  const heroMeta = IMAGE_META['h1-hero']
  const stmtLine1Words = HOME_CONTENT.voyage.line1.split(' ')
  const stmtLine2PrefixWords = HOME_CONTENT.voyage.line2Prefix.trim().split(' ')

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const s2Lines = section.querySelectorAll('[data-v-s2-line]')
      const s2Sub = section.querySelector('[data-v-s2-sub]')
      const s3Words = section.querySelectorAll('[data-v-s3-word]')
      const s3End = section.querySelectorAll('[data-v-s3-end]')

      if (reducedMotion) {
        if (windowRef.current) gsap.set(windowRef.current, { clipPath: 'inset(0% 0% 0% 0% round 0px)' })
        if (mediaRef.current) gsap.set(mediaRef.current, { scale: 1, xPercent: 0 })
        if (overlayRef.current) gsap.set(overlayRef.current, { opacity: 0.82 })
        if (stage1Ref.current) gsap.set(stage1Ref.current, { opacity: 0 })
        if (stage2Ref.current) gsap.set(stage2Ref.current, { opacity: 0 })
        if (stage3Ref.current) gsap.set(stage3Ref.current, { opacity: 1 })
        if (needleRef.current) gsap.set(needleRef.current, { rotation: 0, transformOrigin: '32px 32px' })
        gsap.set([...s3Words, ...s3End], { opacity: 1, y: 0 })
        return
      }

      const mm = gsap.matchMedia()

      // Desktop (>=1024px): 320vh sticky 3-stage scroll choreography
      mm.add('(min-width: 1024px)', () => {
        const winEl = windowRef.current
        const mediaEl = mediaRef.current
        const ovEl = overlayRef.current
        const s1El = stage1Ref.current
        const s2El = stage2Ref.current
        const s3El = stage3Ref.current
        const needleEl = needleRef.current
        if (!winEl || !mediaEl || !ovEl || !s1El || !s2El || !s3El) return

        gsap.set(winEl, { clipPath: 'inset(27% 31% 27% 31% round 28px)' })
        gsap.set(mediaEl, { xPercent: -6, scale: 1.12 })
        gsap.set(ovEl, { opacity: 0 })
        gsap.set(s1El, { opacity: 1, y: 0 })
        gsap.set(s2El, { opacity: 1 })
        gsap.set(s2Lines, { yPercent: 112, opacity: 0 })
        gsap.set(s2Sub, { opacity: 0, y: 20 })
        gsap.set(s3El, { opacity: 0, pointerEvents: 'none' })
        gsap.set(s3Words, { opacity: 0, y: 24 })
        gsap.set(s3End, { opacity: 0, y: 20 })
        if (needleEl) gsap.set(needleEl, { rotation: 165, transformOrigin: '32px 32px' })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        })

        // Timeline normalised to 0..100 (matches scroll percentage directly!)
        // Stage 1 (0 -> 35): window opens, stage 1 headline rises & fades out
        tl.to(
          winEl,
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 35, ease: 'power2.inOut' },
          0
        )
        tl.to(
          s1El,
          { y: -42, opacity: 0, duration: 24, ease: 'power2.in' },
          4
        )

        // Stage 2 (35 -> 70): ship media pans & scales; gradient rises to 0.75; evidence headline rises
        tl.to(
          mediaEl,
          { xPercent: 6, scale: 1.0, duration: 35, ease: 'none' },
          35
        )
        tl.to(
          ovEl,
          { opacity: 0.75, duration: 20, ease: 'power2.out' },
          35
        )
        tl.to(
          s2Lines,
          { yPercent: 0, opacity: 1, duration: 14, stagger: 5, ease: 'power3.out' },
          40
        )
        tl.to(
          s2Sub,
          { opacity: 1, y: 0, duration: 12, ease: 'power3.out' },
          52
        )

        // Stage 3 (70 -> 100): overlay deepens to 0.82; stage 2 fades out; compass + statement + CTA
        tl.to(
          s2El,
          { opacity: 0, y: -18, duration: 8, ease: 'power2.in' },
          68
        )
        tl.to(
          ovEl,
          { opacity: 0.82, duration: 10, ease: 'power2.inOut' },
          70
        )
        tl.set(s3El, { opacity: 1, pointerEvents: 'auto' }, 72)
        if (needleEl) {
          tl.to(
            needleEl,
            { rotation: 0, duration: 12, ease: 'elastic.out(1, 0.55)' },
            73
          )
        }
        tl.to(
          s3Words,
          { opacity: 1, y: 0, duration: 8, stagger: 2.2, ease: 'power3.out' },
          76
        )
        tl.to(
          s3End,
          { opacity: 1, y: 0, duration: 8, stagger: 2, ease: 'power3.out' },
          88
        )
      })

      // Tablet & Mobile (<1024px): no pin, expanding window 80% -> 100% + sequential beat reveals
      mm.add('(max-width: 1023px)', () => {
        if (mobileWindowRef.current) {
          gsap.fromTo(
            mobileWindowRef.current,
            { clipPath: 'inset(0% 10% 0% 10% round 20px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              duration: 1.2,
              ease: 'power2.inOut',
              scrollTrigger: { trigger: mobileWindowRef.current, start: 'top 60%', once: true },
            }
          )
        }
        if (mobileMediaRef.current) {
          gsap.fromTo(
            mobileMediaRef.current,
            { xPercent: -4, scale: 1.1 },
            {
              xPercent: 4,
              scale: 1.02,
              duration: 10,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          )
        }
        const beats = section.querySelectorAll('[data-v-mobile-beat]')
        gsap.fromTo(
          beats,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.16,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: section, start: 'top 72%', once: true },
          }
        )
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <section
      ref={sectionRef}
      id="the-voyage"
      data-tone="abyss"
      aria-label="The ZEMS standard"
      className="relative bg-[var(--abyss)] text-white lg:h-[320vh]"
    >
      {/* DESKTOP STICKY STAGE (>=1024px) */}
      <div className="relative hidden h-[100svh] w-full overflow-hidden bg-[var(--abyss)] lg:sticky lg:top-0 lg:block">
        {/* Expanding media window (38vw x 46vh round 28px -> fullscreen round 0) */}
        <div
          ref={windowRef}
          className="absolute inset-0 z-0 overflow-hidden bg-[var(--navy)] will-change-[clip-path]"
        >
          {/* Oversized media track (-7% / 114%) so -6%..6% travel at scale 1.0 never exposes edges */}
          <div
            ref={mediaRef}
            className="absolute inset-y-0 -left-[7%] h-full w-[114%] will-change-transform"
          >
            {assets.mp4 && !reducedMotion ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={assets.poster || undefined}
                onLoadedMetadata={() => ScrollTrigger.refresh()}
                className="zems-photo h-full w-full object-cover"
                style={{ objectPosition: heroMeta?.focus || '72% 50%' }}
              >
                <source src={assets.mp4} type="video/mp4" />
              </video>
            ) : assets.poster ? (
              <img
                src={assets.poster}
                srcSet={assets.srcSet || undefined}
                sizes="100vw"
                width={1344}
                height={756}
                alt=""
                onLoad={() => ScrollTrigger.refresh()}
                className="zems-photo h-full w-full object-cover"
                style={{ objectPosition: '72% 50%' }}
              />
            ) : null}
          </div>
        </div>

        {/* Abyss overlay rising from bottom (0 -> 0.75 Stage 2 -> 0.82 Stage 3) */}
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(180deg, rgba(2,26,51,0.78) 0%, rgba(2,26,51,0.88) 55%, rgba(2,26,51,0.96) 100%)',
          }}
        />

        {/* Stage 1 copy: centred above the rounded window (>=12vh from top) */}
        <div
          ref={stage1Ref}
          className="pointer-events-none absolute inset-x-0 top-[12vh] z-10 text-center"
        >
          <Container>
            <Eyebrow tone="dark">{HOME_CONTENT.voyage.eyebrow}</Eyebrow>
            <p
              className="mx-auto mt-3 mb-0 max-w-none font-display font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(32px, 3.6vw, 56px)', lineHeight: 1.12 }}
            >
              {HOME_CONTENT.voyage.stage1Title}
            </p>
          </Container>
        </div>

        {/* Stage 2 copy: bottom left inside Container (>=12vh from bottom) */}
        <div
          ref={stage2Ref}
          className="pointer-events-none absolute inset-x-0 bottom-[12vh] z-10"
        >
          <Container>
            <div className="max-w-3xl">
              <div
                className="font-display font-bold tracking-[-0.02em] text-white"
                style={{ fontSize: 'clamp(36px, 4.4vw, 72px)', lineHeight: 1.06 }}
              >
                <span className="block overflow-hidden pt-[0.06em] pb-[0.14em]">
                  <span data-v-s2-line className="block">
                    {HOME_CONTENT.voyage.stage2Line1}
                  </span>
                </span>
                <span className="block overflow-hidden pt-[0.06em] pb-[0.14em]">
                  <span data-v-s2-line className="block text-[var(--gold-light)]">
                    {HOME_CONTENT.voyage.stage2Line2}
                  </span>
                </span>
              </div>
              <p
                data-v-s2-sub
                className="mt-4 mb-0 max-w-[54ch] font-body text-[19px] leading-[1.6] text-white/80"
              >
                {HOME_CONTENT.voyage.stage2Sub}
              </p>
            </div>
          </Container>
        </div>

        {/* Stage 3 copy: centred compass + word-by-word statement + closing + CTA */}
        <div
          ref={stage3Ref}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center py-[12vh] text-center"
        >
          <Container className="flex flex-col items-center">
            <div data-v-s3-end className="mb-8">
              <CompassMark needleRef={needleRef} />
            </div>

            <h2
              className="m-0 font-display font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(44px, 6vw, 104px)', lineHeight: 1.1 }}
            >
              <span className="block pt-[0.06em] pb-[0.08em]">
                {stmtLine1Words.map((w, i) => (
                  <span key={`l1-${i}`} data-v-s3-word className="inline-block">
                    {w}
                    {i < stmtLine1Words.length - 1 ? '\u00A0' : ''}
                  </span>
                ))}
              </span>
              <span className="block pt-[0.06em] pb-[0.14em]">
                {stmtLine2PrefixWords.map((w, i) => (
                  <span key={`l2-${i}`} data-v-s3-word className="inline-block">
                    {w}
                    {'\u00A0'}
                  </span>
                ))}
                <span data-v-s3-word className="inline-block text-[var(--gold-light)]">
                  {HOME_CONTENT.voyage.line2Accent}
                </span>
              </span>
            </h2>

            <p
              data-v-s3-end
              className="mx-auto mt-7 mb-0 max-w-[640px] font-body text-[19px] leading-[1.6] text-white/75"
            >
              {HOME_CONTENT.voyage.closing}
            </p>

            <div data-v-s3-end className="mt-8">
              <Button variant="primary" to="/contact" icon>
                {HOME_CONTENT.voyage.ctaLabel}
              </Button>
            </div>
          </Container>
        </div>
      </div>

      {/* TABLET & MOBILE (<1024px): no pin, expanding window 80% -> 100%, stacked beats */}
      <div className="py-20 lg:hidden">
        <Container className="text-center">
          <div data-v-mobile-beat>
            <Eyebrow tone="dark">{HOME_CONTENT.voyage.eyebrow}</Eyebrow>
            <p
              className="mx-auto mt-3 mb-0 font-display font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(30px, 5.2vw, 44px)', lineHeight: 1.12 }}
            >
              {HOME_CONTENT.voyage.stage1Title}
            </p>
          </div>
        </Container>

        <div
          ref={mobileWindowRef}
          className="relative my-10 w-full overflow-hidden bg-[var(--navy)] aspect-[16/10] will-change-[clip-path]"
        >
          <div
            ref={mobileMediaRef}
            className="absolute inset-y-0 -left-[5%] h-full w-[110%] will-change-transform"
          >
            {assets.poster ? (
              <img
                src={assets.poster}
                srcSet={assets.srcSet || undefined}
                sizes="100vw"
                width={1344}
                height={756}
                alt=""
                className="zems-photo h-full w-full object-cover"
                style={{ objectPosition: '72% 50%' }}
              />
            ) : null}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(2,26,51,0.18) 0%, rgba(2,26,51,0.65) 100%)',
            }}
          />
        </div>

        <Container className="space-y-12 text-center">
          <div data-v-mobile-beat>
            <h3
              className="m-0 font-display font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(28px, 5vw, 40px)', lineHeight: 1.12 }}
            >
              {HOME_CONTENT.voyage.stage2Line1}{' '}
              <span className="text-[var(--gold-light)]">{HOME_CONTENT.voyage.stage2Line2}</span>
            </h3>
            <p className="mx-auto mt-3 mb-0 max-w-[54ch] font-body text-[17px] leading-[1.6] text-white/78">
              {HOME_CONTENT.voyage.stage2Sub}
            </p>
          </div>

          <div data-v-mobile-beat className="flex flex-col items-center border-t border-[var(--line-dark)] pt-12">
            <h2
              className="m-0 font-display font-bold tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(34px, 6.2vw, 56px)', lineHeight: 1.12 }}
            >
              <span className="block">{HOME_CONTENT.voyage.line1}</span>
              <span className="block">
                {HOME_CONTENT.voyage.line2Prefix}
                <span className="text-[var(--gold-light)]">{HOME_CONTENT.voyage.line2Accent}</span>
              </span>
            </h2>
            <p className="mx-auto mt-5 mb-0 max-w-[56ch] font-body text-[17px] leading-[1.6] text-white/75">
              {HOME_CONTENT.voyage.closing}
            </p>
            <div className="mt-7 w-full sm:w-auto">
              <Button variant="primary" to="/contact" icon className="w-full sm:w-auto">
                {HOME_CONTENT.voyage.ctaLabel}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
