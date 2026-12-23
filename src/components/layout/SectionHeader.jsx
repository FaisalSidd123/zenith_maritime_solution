import { Grid } from './Grid'
import { Eyebrow } from '../ui/Eyebrow'

/**
 * v2 SectionHeader (one pattern, everywhere):
 * - Eyebrow ("02 · Our commitment"), 20px gap, then grid row with H2 (cols 1–7)
 *   and intro (cols 8–12), both aligned to the top edge so they start on the same line.
 * - Optional `align="center"` variant (max-width 760px) for CEO note & CTA.
 * - 56px gap desktop / 36px mobile to section body.
 */
export function SectionHeader({
  label,
  title,
  intro,
  control,
  tone = 'light',
  align = 'split',
  headingId,
  className = '',
}) {
  const isDark = tone === 'navy' || tone === 'abyss' || tone === 'dark'
  const headingColor = isDark ? 'text-white' : 'text-[var(--navy)]'
  const introColor = isDark ? 'text-[var(--text-on-navy)]' : 'text-[var(--text-on-light-muted)]'

  if (align === 'center') {
    return (
      <div className={`mx-auto mb-9 max-w-[760px] text-center lg:mb-14 ${className}`.trim()}>
        {label ? (
          <div data-reveal-eyebrow>
            <Eyebrow tone={isDark ? 'dark' : 'light'}>{label}</Eyebrow>
          </div>
        ) : null}
        {title ? (
          <div className="mt-5 overflow-hidden pb-[0.06em]">
            <h2
              id={headingId}
              data-reveal-title
              className={`text-balance ${headingColor}`}
              style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
            >
              {title}
            </h2>
          </div>
        ) : null}
        {intro ? (
          <p
            data-reveal-intro
            className={`mx-auto mt-5 mb-0 ${introColor}`}
            style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}
          >
            {intro}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className={`mb-9 lg:mb-14 ${className}`.trim()}>
      {(label || control) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          {label ? (
            <div data-reveal-eyebrow>
              <Eyebrow tone={isDark ? 'dark' : 'light'}>{label}</Eyebrow>
            </div>
          ) : (
            <span />
          )}
          {control ? (
            <div data-reveal-eyebrow className="shrink-0">
              {control}
            </div>
          ) : null}
        </div>
      )}

      {(title || intro) && (
        <Grid className="items-start">
          {title ? (
            <div className="col-span-12 overflow-hidden pb-[0.06em] lg:col-span-6">
              <h2
                id={headingId}
                data-reveal-title
                className={`text-balance ${headingColor}`}
                style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
              >
                {title}
              </h2>
            </div>
          ) : null}
          {intro ? (
            <div className="col-span-12 mt-4 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:pt-[0.2em]">
              <p
                data-reveal-intro
                className={`m-0 ${introColor}`}
                style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}
              >
                {intro}
              </p>
            </div>
          ) : null}
        </Grid>
      )}
    </div>
  )
}
