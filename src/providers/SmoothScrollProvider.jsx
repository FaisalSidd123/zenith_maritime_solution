import { useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { LenisContext } from './LenisContext'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }) {
  const reducedMotion = useReducedMotion()
  const location = useLocation()
  const navType = useNavigationType()
  const lenisRef = useRef(null)
  const positionsRef = useRef(new Map())

  const contextValue = useMemo(
    () => ({
      getLenis: () => lenisRef.current,
    }),
    []
  )

  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
      }
      return undefined
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      smoothWheel: true,
    })

    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const onTick = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    let resizeTimer = null
    const observer = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh()
      }, 150)
    })
    observer.observe(document.body)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh()
      })
    }

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      window.clearTimeout(resizeTimer)
      window.removeEventListener('load', onLoad)
      observer.disconnect()
      gsap.ticker.remove(onTick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  // Track scroll position of the current route for back/forward restoration
  useEffect(() => {
    const savePos = () => {
      positionsRef.current.set(location.key, window.scrollY)
    }
    window.addEventListener('scroll', savePos, { passive: true })
    return () => window.removeEventListener('scroll', savePos)
  }, [location.key])

  // Handle route changes: refresh ScrollTrigger (useGSAP handles scoped cleanup on unmount),
  // Lenis reset, POP restore, and hash scroll after page transition settles.
  useEffect(() => {
    const lenis = lenisRef.current

    const timer = window.setTimeout(() => {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1))
        if (target) {
          if (lenis) {
            lenis.scrollTo(target, { offset: -104, duration: 0.7 })
          } else {
            const top = target.getBoundingClientRect().top + window.scrollY - 104
            window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
          }
          ScrollTrigger.refresh()
          return
        }
      }

      if (navType === 'POP' && positionsRef.current.has(location.key)) {
        const savedY = positionsRef.current.get(location.key) || 0
        if (lenis) {
          lenis.scrollTo(savedY, { immediate: true })
        } else {
          window.scrollTo(0, savedY)
        }
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }

      ScrollTrigger.refresh()
    }, 340)

    return () => window.clearTimeout(timer)
  }, [location.key, location.pathname, location.hash, navType])

  return (
    <LenisContext.Provider value={contextValue}>
      {children}
    </LenisContext.Provider>
  )
}
