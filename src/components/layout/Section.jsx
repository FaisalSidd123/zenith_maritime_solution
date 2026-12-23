const TONE_STYLES = {
  abyss: 'bg-[var(--abyss)] text-white',
  navy: 'bg-[var(--navy)] text-white',
  chart: 'bg-[var(--chart)] text-[var(--ink)]',
  white: 'bg-[var(--white)] text-[var(--ink)]',
}

/**
 * v2 Section wrapper: clean alternating backgrounds with zero wave dividers or grid patterns.
 * Padding: 72px mobile / 88px tablet / 120px desktop.
 */
export function Section({
  children,
  tone = 'white',
  id,
  compact = false,
  className = '',
  ref,
  'aria-labelledby': ariaLabelledBy,
  ...props
}) {
  const toneClass = TONE_STYLES[tone] || TONE_STYLES.white
  const paddingClass = compact ? 'zems-section-compact' : 'zems-section'

  return (
    <section
      ref={ref}
      id={id}
      data-tone={tone}
      aria-labelledby={ariaLabelledBy}
      className={`relative overflow-x-clip ${toneClass} ${paddingClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  )
}
