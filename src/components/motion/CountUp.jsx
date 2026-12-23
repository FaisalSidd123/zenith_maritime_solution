import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Counts up ONLY real numeric figures (never placeholders).
 */
export function CountUp({ value, suffix = '', className = '' }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(reducedMotion ? value : 0)

  useGSAP(
    () => {
      if (typeof value !== 'number' || Number.isNaN(value)) return
      if (reducedMotion) {
        setDisplay(value)
        return
      }
      const counter = { current: 0 }
      gsap.to(counter, {
        current: value,
        duration: 1.4,
        ease: 'power2.out',
        snap: { current: 1 },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => setDisplay(Math.round(counter.current)),
      })
    },
    { scope: ref, dependencies: [value, reducedMotion] }
  )

  if (typeof value !== 'number' || Number.isNaN(value)) {
    return null
  }

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {display}
      {suffix}
    </span>
  )
}
