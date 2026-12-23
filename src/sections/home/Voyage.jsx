import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Clean minimal side profile SVG of a commercial tanker.
 * Hull fill #0B3763, 1.5px white outline at 70%, thin gold line along hull,
 * aft superstructure and funnel — zero cartoon details.
 */
function TankerProfile({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 76"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Aft funnel */}
      <path
        d="M36 22 L46 22 L50 38 L34 38 Z"
        fill="#0B3763"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="36.5" y1="27" x2="47.2" y2="27" stroke="#E5C16F" strokeWidth="2" />

      {/* Superstructure / accommodation block aft */}
      <path
        d="M28 50 L28 38 L60 38 L60 32 L72 32 L72 38 L78 50 Z"
        fill="#0B3763"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Bridge wings & deckhouse tier */}
      <rect
        x="52"
        y="25"
        width="18"
        height="7"
        rx="1"
        fill="#0B3763"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.5"
      />
      {/* Mast */}
      <line x1="61" y1="25" x2="61" y2="12" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" />
      <line x1="56" y1="16" x2="66" y2="16" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />

      {/* Deck manifolds / pipes (minimal geometric lines) */}
      <line x1="88" y1="47" x2="220" y2="47" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
      <line x1="126" y1="47" x2="126" y2="50" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      <line x1="168" y1="47" x2="168" y2="50" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      <line x1="204" y1="47" x2="204" y2="50" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      {/* Foremast */}
      <line x1="244" y1="50" x2="244" y2="39" stroke="rgba(255,255,255,0.6)" strokeWidth="1.3" />

      {/* Hull */}
      <path
        d="M8 50 L256 50 L272 50 L256 72 L16 72 L10 62 Z"
        fill="#0B3763"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Thin gold line along the hull */}
      <line x1="12" y1="58" x2="266" y2="58" stroke="#E5C16F" strokeWidth="1.4" />
    </svg>
  )
}

/**
 * "The Voyage" scroll story — the single sticky/pinned section exception on the site.
 * Uses native CSS `position: sticky` inside a 260vh section (zero GSAP pin-spacer DOM mutation).
 * - Desktop (>=1024px): scrubbed ship travel (scrub: 1, ease: none) uncovers the statement
 *   via a soft 40px gradient mask tracking the ship's bow; trailing teal wake grows behind stern;
 *   last 15% fades out base layer, scales statement 0.98 -> 1, reveals closing line & CTA.
 * - Tablet/Mobile (<1024px): no pin, 100svh, plays once over 2.8s when entering view.
 * - Reduced motion: static full-colour statement, closing line, CTA, ship parked on right.
 */
export function Voyage() {
  const sectionRef = useRef(null)
  const panelRef = useRef(null)
  const textRef = useRef(null)
  const baseTextRef = useRef(null)
  const fillTextRef = useRef(null)
  const shipTrackRef = useRef(null)
  const shipBobRef = useRef(null)
  const wakeClipRef = useRef(null)
  const endingRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      const section = sectionRef.current
      const panel = panelRef.current
      const textEl = textRef.current
      const baseEl = baseTextRef.current
      const fillEl = fillTextRef.current
      const shipTrack = shipTrackRef.current
      const shipBob = shipBobRef.current
      const wakeClip = wakeClipRef.current
      const ending = endingRef.current
      if (!section || !panel || !textEl || !fillEl || !shipTrack || !wakeClip || !ending) return

      const applyMask = (pxPos) => {
        const edge = `${Math.round(pxPos)}px`
        const mask = `linear-gradient(90deg, #000 calc(${edge} - 20px), transparent calc(${edge} + 20px))`
        fillEl.style.webkitMaskImage = mask
        fillEl.style.maskImage = mask
      }

      if (reducedMotion) {
        gsap.set(baseEl, { opacity: 0 })
        gsap.set(fillEl, { scale: 1, opacity: 1 })
        fillEl.style.webkitMaskImage = 'none'
        fillEl.style.maskImage = 'none'
        gsap.set(wakeClip, { clipPath: 'inset(0 0% 0 0)' })
        gsap.set(ending, { opacity: 1, y: 0 })
        const w = panel.clientWidth || 1200
        const shipW = shipTrack.offsetWidth || 280
        gsap.set(shipTrack, { x: Math.max(0, w - shipW - 48) })
        return
      }

      // Gentle 4s idle bobbing/rocking loop (never fights horizontal travel)
      const bobTween = shipBob
        ? gsap.to(shipBob, {
            y: -3,
            rotation: 1,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: 'center bottom',
          })
        : null

      const mm = gsap.matchMedia()

      // Helper to sync wake clip + text reveal edge directly from ship progress (0..1)
      const updatePositions = (p) => {
        const panelW = panel.clientWidth || window.innerWidth
        const shipW = shipTrack.offsetWidth || (panelW >= 1024 ? 280 : 160)
        const startX = -shipW - 24
        const endX = panelW + 24
        const currentX = startX + (endX - startX) * p
        gsap.set(shipTrack, { x: currentX })

        // Stern edge -> wake line grows from left edge right up to the stern
        const sternPct = Math.max(0, Math.min(100, ((currentX + 18) / panelW) * 100))
        gsap.set(wakeClip, { clipPath: `inset(0 ${100 - sternPct}% 0 0)` })

        // Bow edge -> soft 40px light gradient uncovers statement
        const bowViewportX = currentX + shipW
        const textRect = textEl.getBoundingClientRect()
        const panelRect = panel.getBoundingClientRect()
        const textLeftInPanel = textRect.left - panelRect.left
        const revealPx = bowViewportX - textLeftInPanel
        applyMask(revealPx)
      }

      // Desktop (>=1024px): 260vh sticky scroll story (scrub: 1, ease: none)
      mm.add('(min-width: 1024px)', () => {
        gsap.set(baseEl, { opacity: 1 })
        gsap.set(fillEl, { scale: 0.98 })
        gsap.set(ending, { opacity: 0, y: 24 })
        updatePositions(0)

        const state = { t: 0 }
        gsap.to(state, {
          t: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress
              const shipP = Math.min(1, progress / 0.85)
              updatePositions(shipP)

              // Last 15%: ending reveal
              if (progress >= 0.85) {
                const e = Math.min(1, (progress - 0.85) / 0.15)
                gsap.set(fillEl, { scale: 0.98 + 0.02 * e })
                gsap.set(baseEl, { opacity: 1 - e })
                gsap.set(ending, { opacity: e, y: 24 * (1 - e) })
              } else {
                gsap.set(fillEl, { scale: 0.98 })
                gsap.set(baseEl, { opacity: 1 })
                gsap.set(ending, { opacity: 0, y: 24 })
              }
            },
          },
        })
      })

      // Tablet & Mobile (<1024px): no pin, plays once over 2.8s when entering view
      mm.add('(max-width: 1023px)', () => {
        gsap.set(baseEl, { opacity: 1 })
        gsap.set(fillEl, { scale: 0.98 })
        gsap.set(ending, { opacity: 0, y: 20 })
        updatePositions(0)

        const driver = { p: 0 }
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 72%', once: true },
        })
        tl.to(driver, {
          p: 1,
          duration: 2.8,
          ease: 'none',
          onUpdate: () => updatePositions(driver.p),
        })
        tl.to(fillEl, { scale: 1, duration: 0.45, ease: 'power2.out' }, 2.55)
        tl.to(baseEl, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 2.55)
        tl.to(ending, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 2.6)
      })

      return () => {
        bobTween?.kill()
        mm.revert()
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <section
      ref={sectionRef}
      id="the-voyage"
      data-tone="abyss"
      aria-label="Navigating expertise, delivering solutions"
      className="relative bg-[var(--abyss)] text-white lg:h-[260vh]"
    >
      <div
        ref={panelRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden lg:sticky lg:top-0 lg:h-[100svh]"
        style={{
          background: 'linear-gradient(180deg, #021A33 0%, #032140 58%, #042950 100%)',
        }}
      >
        {/* Faint horizontal horizon line at 64% panel height */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 left-0 top-[64%] h-px bg-white/10"
        />

        {/* Teal wake line (1.5px slightly wavy SVG path) growing behind the ship's stern */}
        <div
          ref={wakeClipRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 left-0 top-[calc(64%-6px)] h-[14px] overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 14"
            preserveAspectRatio="none"
            className="block h-full w-full"
          >
            <path
              d="M0 7 Q60 2 120 7 T240 7 T360 7 T480 7 T600 7 T720 7 T840 7 T960 7 T1080 7 T1200 7 T1320 7 T1440 7"
              stroke="var(--teal)"
              strokeWidth="1.5"
              fill="none"
              opacity="0.88"
            />
          </svg>
        </div>

        {/* Tanker SVG side profile riding along the horizon line */}
        <div
          ref={shipTrackRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[calc(64%-44px)] left-0 z-20 w-[160px] will-change-transform lg:top-[calc(64%-70px)] lg:w-[280px]"
        >
          <div ref={shipBobRef} className="w-full will-change-transform">
            <TankerProfile className="block h-auto w-full" />
          </div>
        </div>

        {/* Two-layer statement positioned cleanly above the horizon inside Container */}
        <Container className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-32 sm:mb-40 lg:mb-44">
            <div ref={textRef} className="relative inline-block">
              {/* Layer A: 10% white base outline layer */}
              <div
                ref={baseTextRef}
                aria-hidden="true"
                className="select-none font-display font-bold tracking-[-0.025em] text-white/10"
                style={{ fontSize: 'clamp(44px, 7vw, 116px)', lineHeight: 1.02 }}
              >
                <span className="block">{HOME_CONTENT.voyage.line1}</span>
                <span className="block">
                  {HOME_CONTENT.voyage.line2Prefix}
                  {HOME_CONTENT.voyage.line2Accent}
                </span>
              </div>

              {/* Layer B: full colour revealed by soft gradient mask tracking the ship's bow */}
              <h2
                ref={fillTextRef}
                className="absolute inset-0 m-0 font-display font-bold tracking-[-0.025em] text-white will-change-transform"
                style={{ fontSize: 'clamp(44px, 7vw, 116px)', lineHeight: 1.02 }}
              >
                <span className="block">{HOME_CONTENT.voyage.line1}</span>
                <span className="block">
                  {HOME_CONTENT.voyage.line2Prefix}
                  <span className="text-[var(--gold-light)]">
                    {HOME_CONTENT.voyage.line2Accent}
                  </span>
                </span>
              </h2>
            </div>
          </div>

          {/* Ending statement + CTA positioned below the horizon line */}
          <div
            ref={endingRef}
            className="mt-6 flex flex-col items-center text-center lg:mt-10"
          >
            <p className="mx-auto m-0 max-w-[640px] text-[19px] leading-[1.6] text-white/72">
              {HOME_CONTENT.voyage.closing}
            </p>
            <div className="mt-7">
              <Button variant="primary" to="/contact" icon>
                {HOME_CONTENT.voyage.ctaLabel}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
