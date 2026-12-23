import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SITE } from '../../content/site'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const INTRO_SESSION_KEY = 'zems_intro_seen_v1'

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
  } catch {
    // ignore storage errors
  }
}

function isStepMode() {
  try {
    return new URLSearchParams(window.location.search).get('intro') === 'step'
  } catch {
    return false
  }
}

function startedOnHome() {
  try {
    return window.location.pathname === '/'
  } catch {
    return true
  }
}

/**
 * Intro (about 2.3 s, first visit per session on "/").
 * Calm and premium: a thin gold ring draws around the ZEMS icon, the company
 * name reveals in spaced capitals, a short gold rule grows beneath it, the
 * tagline fades in, then the whole panel lifts away like a curtain with a
 * soft curved lower edge. Other entry pages get a 0.4 s fade. Skipped with
 * reduced motion.
 */
export function Intro({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const stepMode = isStepMode()
  const rootRef = useRef(null)
  const curtainRef = useRef(null)
  const contentRef = useRef(null)
  const ringRef = useRef(null)
  const ticksRef = useRef(null)
  const iconRef = useRef(null)
  const nameRef = useRef(null)
  const ruleRef = useRef(null)
  const taglineRef = useRef(null)

  const [mode] = useState(() => {
    if (stepMode) return 'full'
    if (reducedMotion) return 'skip'
    if (hasSeenIntro()) return 'repeat'
    return startedOnHome() ? 'full' : 'nonHome'
  })

  const [done, setDone] = useState(mode === 'skip')

  useEffect(() => {
    if (mode === 'skip') {
      markIntroSeen()
      onComplete?.()
    }
  }, [mode, onComplete])

  useGSAP(
    () => {
      if (mode === 'skip' || !rootRef.current) return undefined

      if (mode === 'nonHome' || mode === 'repeat') {
        onComplete?.()
        const t = gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
          onComplete: () => {
            markIntroSeen()
            setDone(true)
          },
        })
        return () => t.kill()
      }

      const ring = ringRef.current
      const ringLen = ring ? ring.getTotalLength() : 600
      const nameInner = nameRef.current ? nameRef.current.querySelector('[data-intro-name]') : null

      gsap.set(ring, { strokeDasharray: ringLen, strokeDashoffset: ringLen, rotation: -90, svgOrigin: '100 100' })
      gsap.set(ticksRef.current, { opacity: 0 })
      gsap.set(iconRef.current, { opacity: 0, scale: 0.9 })
      gsap.set(nameInner, { yPercent: 110 })
      gsap.set(ruleRef.current, { scaleX: 0, transformOrigin: 'center center' })
      gsap.set(taglineRef.current, { opacity: 0, y: 8 })

      const tl = gsap.timeline({
        paused: stepMode,
        onComplete: () => {
          if (!stepMode) {
            markIntroSeen()
            setDone(true)
          }
        },
      })

      tl.to(ring, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.1)
      tl.to(ticksRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.7)
      tl.to(iconRef.current, { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }, 0.35)
      tl.to(nameInner, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 0.75)
      tl.to(ruleRef.current, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 0.95)
      tl.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 1.1)
      tl.to(contentRef.current, { opacity: 0, y: -24, duration: 0.35, ease: 'power2.in' }, 1.75)
      tl.to(curtainRef.current, { yPercent: -112, duration: 0.75, ease: 'power3.inOut' }, 1.8)
      // Start the hero entrance as the curtain begins to lift, so it is already
      // arriving when the hero comes into view (no empty moment).
      if (!stepMode) tl.call(() => onComplete?.(), null, 1.85)

      if (stepMode) {
        window.__ZEMS_INTRO_TL__ = tl
        tl.seek(0)
      }

      return () => {
        if (window.__ZEMS_INTRO_TL__ === tl) delete window.__ZEMS_INTRO_TL__
        tl.kill()
      }
    },
    { scope: rootRef, dependencies: [mode, stepMode] }
  )

  if (done) return null

  if (mode === 'nonHome' || mode === 'repeat') {
    return (
      <div
        ref={rootRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] bg-[var(--abyss)]"
        data-intro-mode={mode}
      />
    )
  }

  const cardinal = [0, 90, 180, 270]

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] overflow-hidden"
      data-intro-active="true"
      data-intro-mode="full"
    >
      {/* Curtain: abyss panel with a soft curved lower edge, lifts away at the end */}
      <div ref={curtainRef} className="absolute inset-x-0 top-0 h-[112%] will-change-transform">
        <div
          className="absolute inset-0 bg-[var(--abyss)]"
          style={{ borderBottomLeftRadius: '50% 8%', borderBottomRightRadius: '50% 8%' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 40% 36% at 50% 44%, rgba(11,55,99,0.55) 0%, rgba(2,26,51,0) 70%)',
          }}
        />

        <div
          ref={contentRef}
          className="absolute inset-x-0 top-0 flex h-[100vh] flex-col items-center justify-center px-6"
        >
          <div className="relative flex h-[168px] w-[168px] items-center justify-center sm:h-[188px] sm:w-[188px]">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none">
              <circle ref={ringRef} cx="100" cy="100" r="92" stroke="var(--gold)" strokeWidth="1" />
              <g ref={ticksRef}>
                {cardinal.map((deg) => {
                  const rad = ((deg - 90) * Math.PI) / 180
                  return (
                    <line
                      key={deg}
                      x1={100 + 84 * Math.cos(rad)}
                      y1={100 + 84 * Math.sin(rad)}
                      x2={100 + 92 * Math.cos(rad)}
                      y2={100 + 92 * Math.sin(rad)}
                      stroke="var(--gold-light)"
                      strokeWidth="1.25"
                    />
                  )
                })}
              </g>
            </svg>
            <img
              ref={iconRef}
              src={SITE.logos.iconDark}
              alt=""
              width={112}
              height={92}
              className="relative z-10 h-[84px] w-auto object-contain sm:h-[92px]"
            />
          </div>

          <div ref={nameRef} className="mt-8 overflow-hidden pt-[0.08em] pb-[0.16em]">
            <div
              data-intro-name
              className="font-display text-[15px] font-semibold tracking-[0.34em] text-white uppercase sm:text-[17px]"
            >
              {SITE.name}
            </div>
          </div>

          <div ref={ruleRef} className="mt-4 h-px w-[96px] bg-[var(--gold)]" />

          <div
            ref={taglineRef}
            className="mt-4 text-center font-display text-[14px] font-normal tracking-[0.02em] text-white/70 sm:text-[15px]"
          >
            {SITE.tagline}
          </div>
        </div>
      </div>
    </div>
  )
}
