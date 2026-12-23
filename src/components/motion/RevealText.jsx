import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { DURATION, EASE, SCROLL_TRIGGER_DEFAULTS, STAGGER } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Splits heading text into lines and rises them cleanly through overflow masks.
 * Falls back to a simple 0.2s fade under prefers-reduced-motion.
 */
export function RevealText({ children, className = '', delay = 0 }) {
  const containerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      const target = containerRef.current
      if (!target) return

      if (reducedMotion) {
        gsap.set(target, { opacity: 1, y: 0 })
        return
      }

      const heading = target.querySelector('h1, h2, h3, p') || target
      const split = new SplitType(heading, { types: 'lines' })

      if (!split.lines || !split.lines.length) {
        return
      }

      split.lines.forEach((line) => {
        const wrapper = document.createElement('div')
        wrapper.style.overflow = 'hidden'
        wrapper.style.display = 'block'
        line.parentNode.insertBefore(wrapper, line)
        wrapper.appendChild(line)
      })

      gsap.from(split.lines, {
        yPercent: 105,
        opacity: 0,
        duration: DURATION.reveal,
        stagger: STAGGER.lines,
        delay,
        ease: EASE.helmGsap,
        scrollTrigger: {
          trigger: target,
          ...SCROLL_TRIGGER_DEFAULTS,
        },
      })

      return () => {
        split.revert()
      }
    },
    { scope: containerRef, dependencies: [reducedMotion, delay] }
  )

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
