/**
 * v2 Card primitive: radius 16px, 1px subtle border, 28px padding, lift 4px on hover.
 */
export function Card({
  children,
  tone = 'white',
  interactive = false,
  className = '',
  as = 'div',
  ...props
}) {
  const Tag = as
  const toneClass =
    tone === 'navy'
      ? 'bg-[var(--navy-700)] text-white border border-[var(--line-dark)]'
      : tone === 'abyss'
        ? 'bg-[var(--abyss)] text-white border border-[var(--line-dark)]'
        : tone === 'chart'
          ? 'bg-[var(--chart)] text-[var(--ink)] border border-[var(--line-light)]'
          : 'bg-[var(--white)] text-[var(--ink)] border border-[var(--line-light)]'

  return (
    <Tag
      className={`zems-card ${toneClass} ${interactive ? 'zems-card-interactive' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}
