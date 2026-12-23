import { IMAGE_META } from '../../content/images'
import { resolvePhotoSet } from '../../lib/photos'

/**
 * Renders real responsive WebP photos when available.
 * In production builds, never renders a "Photo pending" placeholder.
 */
export function PhotoSlot({
  prefix,
  alt,
  sizes = '100vw',
  width = 1152,
  height = 864,
  className = '',
  style,
  loading = 'lazy',
}) {
  const set = resolvePhotoSet(prefix)
  const meta = IMAGE_META[prefix]

  if (set && set.src) {
    return (
      <img
        src={set.src}
        srcSet={set.srcSet || undefined}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt || meta?.alt || ''}
        loading={loading}
        className={`zems-photo h-full w-full object-cover ${className}`.trim()}
        style={{ objectPosition: meta?.focus || '50% 50%', ...style }}
      />
    )
  }

  return null
}
