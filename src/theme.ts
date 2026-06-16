/**
 * BLEND design tokens — the single source of truth for the visual system.
 *
 * Per CLAUDE.md §4 / §8: import these everywhere. Never hardcode hex values in
 * screens or components. Accent colors (amber / blue / green) are reserved for
 * STATUS only; the rest of the app is clean white + near-black text.
 */
export const theme = {
  colors: {
    /** Page background */
    background: '#FFFFFF',
    white: '#FFFFFF',
    /** Primary text & solid black buttons */
    textPrimary: '#101012',
    /** Secondary / muted text */
    textSecondary: '#8A8A90',
    /** Input placeholder text */
    placeholder: '#BFBFC6',
    /** Hairline divider */
    divider: '#E7E7EB',
    /** Card / control border */
    border: '#DCDCE1',
    /** Status — "In review" */
    statusAmber: '#F59E0B',
    /** Status — active / links / current step */
    statusBlue: '#0A84FF',
    /** Status — done */
    statusGreen: '#34C759',
    /** Brand orange (logo mark) — used as a gradient only */
    brandOrange: {
      start: '#FFC24B',
      end: '#F5851F',
    },
  },

  /** Corner radii */
  radius: {
    card: 16,
    pill: 999,
  },

  /** 4-based spacing scale */
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },

  /** Typography — system font (SF Pro / -apple-system) */
  font: {
    family: 'System',
    size: {
      caption: 12,
      small: 13,
      body: 15,
      title: 17,
      heading: 22,
      display: 28,
    },
    weight: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
} as const;

/** Convenience tuple for the brand-orange LinearGradient. */
export const brandOrangeGradient = [
  theme.colors.brandOrange.start,
  theme.colors.brandOrange.end,
] as const;

export type Theme = typeof theme;
