import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * v2 Button primitive: 48px tall (44px compact nav), radius 8px, Inter 600 15px.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon = false,
  className = '',
  type = 'button',
  ...props
}) {
  const variantClass =
    variant === 'primary'
      ? 'zems-btn-primary'
      : variant === 'secondary-light'
        ? 'zems-btn-secondary-light'
        : 'zems-btn-secondary'
  const sizeClass = size === 'sm' ? 'zems-btn-sm' : ''
  const classes = `zems-btn ${variantClass} ${sizeClass} ${className}`.trim()

  const content = (
    <>
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {icon ? <ArrowRight className="zems-btn-arrow h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" /> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
