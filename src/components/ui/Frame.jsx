/**
 * Fixed aspect-ratio photographic frame (radius 12px default or 16px/24px).
 */
export function Frame({
  children,
  ratio = '4/3',
  radius = '12px',
  className = '',
  caption,
  ...props
}) {
  return (
    <figure className={`m-0 ${className}`.trim()} {...props}>
      <div
        className="relative w-full overflow-hidden bg-[var(--navy-700)]"
        style={{ aspectRatio: ratio, borderRadius: radius }}
      >
        {children}
      </div>
      {caption ? (
        <figcaption className="mt-3 font-body text-[13px] leading-snug text-[var(--ink)]/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
