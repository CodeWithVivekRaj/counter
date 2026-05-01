export const darkTheme = {
  BG:             '#0e0f14',
  SURFACE:        '#16181f',
  GOLD:           '#c8a96a',
  ACCENT:         '#e44dab',
  TEXT_PRIMARY:   '#eaeaf2',
  TEXT_SECONDARY: '#8a8fa8',
  BORDER:         '#21232e',
  ERROR:          '#c0444a',
} as const;

export const lightTheme = {
  BG:             '#faf8f4',
  SURFACE:        '#f2ede6',
  GOLD:           '#8b6320',
  ACCENT:         '#e44dab',
  TEXT_PRIMARY:   '#1c1917',
  TEXT_SECONDARY: '#78716c',
  BORDER:         '#e5dfd6',
  ERROR:          '#a83535',
} as const;

export type Theme = typeof darkTheme;
