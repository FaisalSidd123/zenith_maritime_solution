/**
 * v2 IconCircle primitive: 44px circle with subtle surface tint
 * (navy 6% on light, white 8% on dark), framing 20px Lucide icons stroke 1.75.
 */
export function IconCircle({ children, tone = 'light', className = '' }) {
  const bg =
    tone === 'dark'
      ? 'bg-[var(--icon-circle-dark)] text-[var(--gold-light)]'
      : 'bg-[var(--icon-circle-light)] text-[var(--navy)]'

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${bg} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
