import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'
import { EASE } from '../lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Shared v2 section reveal hook:
 * - Triggers once when section top reaches 80% of viewport.
 * - Eyebrow fades in, H2 rises through mask (0.9s), intro fades up 24px,
 *   body items [data-reveal-item] stagger in (y: 32, scale 0.98 -> 1, 0.8s, 0.08s stagger).
 * - Under prefers-reduced-motion: simple 0.2s opacity fade only.
 */
export function useSectionReveal(scopeRef, { start = 'top 80%' } = {}) {
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      const root = scopeRef.current
      if (!root) return

      const eyebrows = root.querySelectorAll('[data-reveal-eyebrow]')
      const titles = root.querySelectorAll('[data-reveal-title]')
      const intros = root.querySelectorAll('[data-reveal-intro]')
      const items = root.querySelectorAll('[data-reveal-item]')
      const all = [...eyebrows, ...titles, ...intros, ...items]
      if (!all.length) return

      if (reducedMotion) {
        gsap.fromTo(
          all,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.2,
            ease: 'power1.out',
            scrollTrigger: { trigger: root, start: 'top 90%', once: true },
          }
        )
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start, once: true },
      })

      if (eyebrows.length) {
        tl.fromTo(
          eyebrows,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: EASE.helmGsap },
          0
        )
      }
      if (titles.length) {
        tl.fromTo(
          titles,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: EASE.helmGsap,
            clearProps: 'transform',
          },
          0.06
        )
      }
      if (intros.length) {
        tl.fromTo(
          intros,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: EASE.helmGsap,
            clearProps: 'transform',
          },
          0.16
        )
      }
      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 32, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: EASE.helmGsap,
            clearProps: 'transform',
          },
          0.22
        )
      }
    },
    { scope: scopeRef, dependencies: [reducedMotion, start] }
  )
}
