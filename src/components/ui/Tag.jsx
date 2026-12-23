const TAG_STYLES = {
  gold: 'border-[var(--gold)]/45 text-[var(--gold-light)] bg-[var(--gold)]/12',
  'gold-light': 'border-[var(--gold)]/55 text-[var(--gold-ink)] bg-[var(--gold)]/12',
  teal: 'border-[var(--teal)]/50 text-[#7AD2EE] bg-[var(--teal)]/16',
  'teal-light': 'border-[var(--teal)]/45 text-[var(--teal-ink)] bg-[var(--teal)]/10',
  'teal-soft': 'border-[var(--teal-soft)]/55 text-[#9CC9DA] bg-[var(--teal-soft)]/14',
  neutral: 'border-[var(--line-light)] text-[var(--navy)] bg-[var(--chart)]',
  'neutral-dark': 'border-[var(--line-dark)] text-[var(--text-on-navy)] bg-white/6',
}

export function Tag({ children, tone = 'neutral', className = '', ...props }) {
  const styleClass = TAG_STYLES[tone] || TAG_STYLES.neutral
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-[10px] py-[4px] font-body text-[12px] font-semibold leading-none tracking-[0.08em] uppercase ${styleClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  )
}
