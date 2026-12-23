import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SITE } from '../../content/site'
import { EASE } from '../../lib/motion'

let hasMountedOnce = false

/**
 * Route-level page transition: navy panel with ZEMS icon sweeps UP from the bottom
 * on exit, new page loads behind it, then the panel continues off the top on enter.
 * Skipped cleanly on the very first page load (StrictMode-safe).
 */
export function PageTransition({ children }) {
  const reducedMotion = useReducedMotion()
  const [isInitialLoad] = useState(() => !hasMountedOnce)

  useEffect(() => {
    hasMountedOnce = true
  }, [])

  if (reducedMotion) {
    return (
      <motion.div
        initial={isInitialLoad ? false : { opacity: 0.94 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0.94 }}
        transition={{ duration: 0.18 }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <>
      <motion.div
        initial={isInitialLoad ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE.helm }}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[var(--abyss)]"
        initial={false}
        animate={{ y: '-100%' }}
        exit={{ y: '0%' }}
        transition={{ duration: 0.45, ease: EASE.tide }}
      >
        <img
          src={SITE.logos.iconDark}
          alt=""
          width={68}
          height={56}
          className="h-14 w-auto opacity-90"
        />
      </motion.div>
    </>
  )
}
