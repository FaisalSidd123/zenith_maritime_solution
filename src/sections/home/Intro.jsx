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
 * v2 Intro sequence (~2.6s total, strictly <= 2.7s):
 * - Keeps compass ring, needle, icon and horizon split.
 * - Removes coordinates line; fades in tagline "Navigating Expertise. Delivering Solutions." in Inter 15px.
 * - Plays full sequence only when session starts on "/", otherwise 0.4s fade.
 * - Skipped entirely under prefers-reduced-motion.
 */
export function Intro({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const stepMode = isStepMode()
  const rootRef = useRef(null)
  const topHalfRef = useRef(null)
  const bottomHalfRef = useRef(null)
  const ringRef = useRef(null)
  const ticksRef = useRef(null)
  const needleRef = useRef(null)
  const iconRef = useRef(null)
  const lettersRef = useRef(null)
  const taglineRef = useRef(null)
  const horizonRef = useRef(null)
  const centerWrapRef = useRef(null)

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
      if (mode === 'skip' || !rootRef.current) return

      if (mode === 'nonHome' || mode === 'repeat') {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: mode === 'nonHome' ? 0.4 : 0.45,
          ease: 'power2.out',
          onComplete: () => {
            markIntroSeen()
            setDone(true)
            onComplete?.()
          },
        })
        return
      }

      const ring = ringRef.current
      const ringLen = ring ? ring.getTotalLength() : 540
      const letterEls = lettersRef.current
        ? Array.from(lettersRef.current.querySelectorAll('[data-letter]'))
        : []

      gsap.set(ring, { strokeDasharray: ringLen, strokeDashoffset: ringLen })
      gsap.set(ticksRef.current, { opacity: 0 })
      gsap.set(needleRef.current, { rotation: 220, transformOrigin: '100px 100px', opacity: 0 })
      gsap.set(iconRef.current, { opacity: 0, scale: 0.96 })
      gsap.set(letterEls, { yPercent: 110, opacity: 0 })
      gsap.set(taglineRef.current, { opacity: 0, y: 8 })
      gsap.set(horizonRef.current, { scaleX: 0, transformOrigin: 'center center', opacity: 0 })
      gsap.set(topHalfRef.current, { yPercent: 0 })
      gsap.set(bottomHalfRef.current, { yPercent: 0 })
      gsap.set(centerWrapRef.current, { opacity: 1 })

      const tl = gsap.timeline({
        paused: stepMode,
        onComplete: () => {
          if (!stepMode) {
            markIntroSeen()
            setDone(true)
            onComplete?.()
          }
        },
      })

      tl.to(ring, { strokeDashoffset: 0, duration: 0.78, ease: 'power2.inOut' }, 0.15)
      tl.to(ticksRef.current, { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.3)
      tl.to(needleRef.current, { opacity: 1, duration: 0.12 }, 0.45)
      tl.to(needleRef.current, { rotation: 0, duration: 0.95, ease: 'elastic.out(1, 0.5)' }, 0.45)
      tl.to(iconRef.current, { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out' }, 1.0)
      tl.to(
        letterEls,
        { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.05, ease: 'power3.out' },
        1.05
      )
      tl.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.25)
      tl.to(horizonRef.current, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.inOut' }, 1.92)
      tl.to(centerWrapRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 2.08)
      tl.to(topHalfRef.current, { yPercent: -100, duration: 0.48, ease: 'power3.inOut' }, 2.1)
      tl.to(bottomHalfRef.current, { yPercent: 100, duration: 0.48, ease: 'power3.inOut' }, 2.1)
      tl.to(horizonRef.current, { opacity: 0, duration: 0.16 }, 2.42)

      if (stepMode) {
        window.__ZEMS_INTRO_TL__ = tl
        tl.seek(0)
      }

      return () => {
        if (window.__ZEMS_INTRO_TL__ === tl) {
          delete window.__ZEMS_INTRO_TL__
        }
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

  const ticks = Array.from({ length: 36 }, (_, i) => i * 10)

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] overflow-hidden"
      data-intro-active="true"
      data-intro-mode="full"
    >
      <div ref={topHalfRef} className="absolute inset-x-0 top-0 h-1/2 bg-[var(--abyss)]" />
      <div ref={bottomHalfRef} className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--abyss)]" />

      <div
        ref={horizonRef}
        className="pointer-events-none absolute top-1/2 right-0 left-0 z-30 h-[2px] -translate-y-1/2 bg-[var(--teal)] shadow-[0_0_24px_rgba(8,140,179,0.75)]"
      />

      <div
        ref={centerWrapRef}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6"
      >
        <div className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[250px] sm:w-[250px]">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none">
            <circle ref={ringRef} cx="100" cy="100" r="86" stroke="var(--gold)" strokeWidth="1.25" />
            <g ref={ticksRef}>
              {ticks.map((deg) => {
                const isMajor = deg % 90 === 0
                const isMid = deg % 30 === 0
                const rad = ((deg - 90) * Math.PI) / 180
                const r1 = isMajor ? 74 : isMid ? 78 : 82
                const r2 = 86
                return (
                  <line
                    key={deg}
                    x1={100 + r1 * Math.cos(rad)}
                    y1={100 + r1 * Math.sin(rad)}
                    x2={100 + r2 * Math.cos(rad)}
                    y2={100 + r2 * Math.sin(rad)}
                    stroke="var(--gold-light)"
                    strokeWidth={isMajor ? 1.6 : isMid ? 1.1 : 0.65}
                    opacity={isMajor ? 1 : isMid ? 0.72 : 0.38}
                  />
                )
              })}
              <text
                x="100"
                y="12"
                textAnchor="middle"
                fill="var(--gold-light)"
                fontSize="11"
                fontFamily="var(--font-body)"
                fontWeight="600"
              >
                N
              </text>
            </g>
            <g ref={needleRef}>
              <polygon points="100,20 106,46 94,46" fill="var(--gold-light)" />
              <polygon points="100,180 105,154 95,154" fill="var(--teal)" opacity="0.7" />
              <circle cx="100" cy="20" r="2.2" fill="var(--gold-light)" />
            </g>
          </svg>

          <div
            ref={iconRef}
            className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--abyss)]/90 sm:h-28 sm:w-28"
            style={{ boxShadow: '0 0 0 1px rgba(229,193,111,0.16)' }}
          >
            <img
              src={SITE.logos.iconDark}
              alt=""
              width={78}
              height={64}
              className="h-14 w-auto object-contain sm:h-16"
            />
          </div>
        </div>

        <div
          ref={lettersRef}
          className="mt-5 flex overflow-hidden font-display text-[26px] font-bold tracking-[0.14em] text-white sm:text-[30px]"
        >
          {SITE.shortName.split('').map((ch, idx) => (
            <span key={`${ch}-${idx}`} data-letter className="inline-block">
              {ch}
            </span>
          ))}
        </div>

        <div
          ref={taglineRef}
          className="mt-2.5 text-center font-body text-[15px] font-normal text-[var(--text-on-navy)]"
        >
          {SITE.tagline}
        </div>
      </div>
    </div>
  )
}
