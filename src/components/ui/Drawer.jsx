import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

/**
 * Accessible slide-over Drawer primitive (keyboard Escape close, focus-friendly backdrop).
 */
export function Drawer({ open, onClose, title, children }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Panel'}
        >
          <motion.button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.28 }}
            className="absolute inset-0 cursor-pointer border-0 bg-[var(--abyss)]/70 backdrop-blur-sm"
          />
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: EASE.helm }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[var(--line-dark)] bg-[var(--abyss)] text-white"
          >
            <div className="flex items-center justify-between border-b border-[var(--line-dark)] px-6 py-5">
              <span className="font-body text-[13px] font-semibold tracking-[0.08em] text-[var(--gold-light)] uppercase">
                {title}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--line-dark)] text-white transition-colors hover:border-[var(--gold-light)] hover:text-[var(--gold-light)]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
