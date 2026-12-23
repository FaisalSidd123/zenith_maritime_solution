export function Eyebrow({ children, tone = 'dark', className = '', ...props }) {
  const color = tone === 'dark' ? 'text-[var(--gold-light)]' : 'text-[var(--teal-ink)]'
  return (
    <span
      className={`inline-block font-body text-[13px] font-semibold leading-none tracking-[0.12em] uppercase ${color} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  )
}
