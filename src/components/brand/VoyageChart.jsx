import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE, SCROLL_TRIGGER_DEFAULTS } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animated SVG line chart (speed against consumption over a voyage).
 * Inter 13px legend and labels — zero monospace.
 */
export function VoyageChart({ label = 'Illustrative' }) {
  const wrapRef = useRef(null)
  const speedPathRef = useRef(null)
  const fuelPathRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const speedD = 'M 44 108 C 96 102, 134 74, 186 78 C 238 82, 276 62, 328 66 C 380 70, 418 88, 474 72'
  const fuelD = 'M 44 140 C 96 136, 134 114, 186 118 C 238 122, 276 92, 328 84 C 380 76, 418 68, 474 52'

  useGSAP(
    () => {
      const paths = [speedPathRef.current, fuelPathRef.current].filter(Boolean)
      if (!paths.length) return

      if (reducedMotion) {
        paths.forEach((p) => {
          const len = p.getTotalLength()
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: 0 })
        })
        return
      }

      paths.forEach((p) => {
        const len = p.getTotalLength()
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
      })

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.4,
        stagger: 0.2,
        ease: EASE.tideGsap,
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 60%',
          once: SCROLL_TRIGGER_DEFAULTS.once,
        },
      })
    },
    { scope: wrapRef, dependencies: [reducedMotion] }
  )

  return (
    <div
      ref={wrapRef}
      className="rounded-[var(--radius-frame)] border border-[var(--line-dark)] bg-[var(--abyss)]/65 p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 font-body text-[13px] font-medium">
          <span className="inline-flex items-center gap-1.5 text-[#7AD2EE]">
            <span className="h-[2px] w-3.5 bg-[var(--teal)]" aria-hidden="true" />
            Speed (kn)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--gold-light)]">
            <span className="h-[2px] w-3.5 bg-[var(--gold-light)]" aria-hidden="true" />
            Consumption (MT/d)
          </span>
        </div>
        <span className="rounded-full border border-[var(--teal)]/45 bg-[var(--teal)]/15 px-2.5 py-0.5 font-body text-[12px] font-semibold text-[#7AD2EE]">
          {label}
        </span>
      </div>

      <svg
        viewBox="0 0 500 185"
        fill="none"
        className="block h-auto w-full"
        role="img"
        aria-label="Illustrative voyage speed versus bunker consumption line chart"
      >
        {[40, 75, 110, 145].map((y) => (
          <line
            key={y}
            x1="44"
            y1={y}
            x2="476"
            y2={y}
            stroke="var(--line-dark)"
            strokeWidth="0.7"
            strokeDasharray="3 5"
          />
        ))}
        <line x1="44" y1="24" x2="44" y2="154" stroke="var(--steel)" strokeWidth="1" />
        <line x1="44" y1="154" x2="476" y2="154" stroke="var(--steel)" strokeWidth="1" />

        {['Day 1', 'Day 4', 'Day 7', 'Day 10', 'Day 13'].map((d, i) => (
          <text
            key={d}
            x={44 + i * 107.5}
            y="174"
            textAnchor="middle"
            fill="rgba(255,255,255,0.62)"
            fontFamily="var(--font-body)"
            fontSize="12"
          >
            {d}
          </text>
        ))}

        <path ref={speedPathRef} d={speedD} stroke="var(--teal)" strokeWidth="2.4" strokeLinecap="round" />
        <path ref={fuelPathRef} d={fuelD} stroke="var(--gold-light)" strokeWidth="2.2" strokeLinecap="round" />

        <circle cx="474" cy="72" r="3.5" fill="var(--teal)" />
        <circle cx="474" cy="52" r="3.5" fill="var(--gold-light)" />
      </svg>
    </div>
  )
}
