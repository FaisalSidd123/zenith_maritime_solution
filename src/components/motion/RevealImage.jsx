import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { DURATION, EASE, SCROLL_TRIGGER_DEFAULTS } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Horizontal wipe reveal ("like a chart being unrolled") with inner image scale settling.
 */
export function RevealImage({ children, className = '' }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const media = el.querySelector('img')

      if (reducedMotion) {
        gsap.set(el, { clipPath: 'inset(0 0% 0 0)', opacity: 1 })
        if (media) gsap.set(media, { scale: 1 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          ...SCROLL_TRIGGER_DEFAULTS,
        },
      })

      tl.fromTo(
        el,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: DURATION.reveal + 0.15, ease: EASE.tideGsap }
      )
      if (media) {
        tl.fromTo(
          media,
          { scale: 1.1 },
          { scale: 1, duration: DURATION.hero, ease: EASE.helmGsap },
          0
        )
      }
    },
    { scope: ref, dependencies: [reducedMotion] }
  )

  return (
    <div ref={ref} className={`h-full w-full overflow-hidden ${className}`.trim()}>
      {children}
    </div>
  )
}
