import { SITE } from '../../content/site'

/**
 * Renders ONLY the supplied client PNG logo files.
 * - `icon`: navbar / compact marks (paired with "ZEMS" in heading font when withWordmark=true)
 * - `full`: intro & footer only
 */
export function Logo({
  variant = 'icon',
  surface = 'dark',
  withWordmark = false,
  height = 40,
  width,
  className = '',
}) {
  const isDark = surface === 'dark'
  const src =
    variant === 'full'
      ? isDark
        ? SITE.logos.fullDark
        : SITE.logos.fullLight
      : isDark
        ? SITE.logos.iconDark
        : SITE.logos.iconLight

  if (variant === 'full') {
    const w = width || 220
    const h = Math.round(w * 0.625)
    return (
      <img
        src={src}
        alt="Zenith Maritime Solutions — Navigating Expertise. Delivering Solutions."
        width={w}
        height={h}
        style={{ width: `${w}px`, height: 'auto' }}
        className={`block select-none object-contain ${className}`.trim()}
      />
    )
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`.trim()}>
      <img
        src={src}
        alt={withWordmark ? '' : 'Zenith Maritime Solutions'}
        width={Math.round(height * 1.21)}
        height={height}
        style={{ height: `${height}px`, width: 'auto' }}
        className="block object-contain"
      />
      {withWordmark ? (
        <span
          className={`font-display text-[18px] font-semibold leading-none tracking-[0.18em] uppercase ${
            isDark ? 'text-white' : 'text-[var(--navy)]'
          }`}
        >
          {SITE.shortName}
        </span>
      ) : null}
    </span>
  )
}
