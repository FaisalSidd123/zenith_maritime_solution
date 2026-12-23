import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Inner-frame scrubbed parallax (max 8% vertical shift, moves image inside its fixed frame).
 */
export function Parallax({ children, amount = 6, className = '' }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return
      const clamped = Math.min(8, Math.max(0, amount))
      gsap.fromTo(
        ref.current,
        { yPercent: -clamped },
        {
          yPercent: clamped,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    },
    { scope: ref, dependencies: [reducedMotion, amount] }
  )

  return (
    <div ref={ref} className={`h-[116%] w-full -mt-[8%] ${className}`.trim()}>
      {children}
    </div>
  )
}
