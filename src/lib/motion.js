/**
 * Shared motion tokens matching section 9 ("Motion system") of the design brief.
 * Motion feels like marine instruments: precise, weighted, settling.
 */

export const EASE = {
  helm: [0.22, 1, 0.36, 1],
  helmCss: 'cubic-bezier(0.22, 1, 0.36, 1)',
  helmGsap: 'power3.out',
  tide: [0.65, 0, 0.35, 1],
  tideCss: 'cubic-bezier(0.65, 0, 0.35, 1)',
  tideGsap: 'power2.inOut',
  needleGsap: 'elastic.out(1, 0.55)',
}

export const DURATION = {
  hover: 0.3,
  reveal: 0.8,
  hero: 1.2,
  line: 1.2,
  reducedFade: 0.2,
}

export const STAGGER = {
  lines: 0.08,
  cards: 0.1,
}

export const SCROLL_TRIGGER_DEFAULTS = {
  start: 'top 78%',
  once: true,
}
