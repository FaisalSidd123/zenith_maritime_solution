import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

/**
 * Accessible Accordion row primitive (72px collapsed height, rotating plus icon,
 * animated height/opacity panel). Supports dark and light surfaces.
 */
export function AccordionItem({
  id,
  number,
  title,
  isOpen,
  onToggle,
  children,
  tone = 'light',
  accent = 'gold',
}) {
  const reactId = useId()
  const panelId = `accordion-panel-${id || reactId}`
  const buttonId = `accordion-btn-${id || reactId}`
  const reducedMotion = useReducedMotion()
  const isDark = tone === 'dark' || tone === 'navy'

  const borderClass = isDark ? 'border-[var(--line-dark)]' : 'border-[var(--line-light)]'
  const titleClass = isDark ? 'text-white' : 'text-[var(--navy)]'
  const numClass =
    accent === 'teal'
      ? isDark
        ? 'text-[#7AD2EE]'
        : 'text-[var(--teal-ink)]'
      : isDark
        ? 'text-[var(--gold-light)]'
        : 'text-[var(--gold-ink)]'

  return (
    <div id={id} className={`border-b ${borderClass}`}>
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:opacity-90"
      >
        <div className="flex items-baseline gap-5">
          {number ? (
            <span className={`font-body text-[14px] font-semibold tabular-nums ${numClass}`}>
              {number}
            </span>
          ) : null}
          <span
            className={`font-display text-[19px] font-semibold tracking-[-0.01em] md:text-[21px] ${titleClass}`}
          >
            {title}
          </span>
        </div>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${borderClass} ${
            isOpen ? 'rotate-45' : 'rotate-0'
          }`}
          aria-hidden="true"
        >
          <Plus className={`h-4 w-4 ${numClass}`} strokeWidth={1.75} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: EASE.helm }}
            className="overflow-hidden"
          >
            <div className="pb-7 pt-1 pl-0 md:pl-10">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
