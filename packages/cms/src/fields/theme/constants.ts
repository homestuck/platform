export const THEME_SURFACE_TOKENS = [
  'background',
  'foreground',
  'card',
  'cardForeground',
  'popover',
  'popoverForeground',
] as const

export const THEME_SEMANTIC_TOKENS = [
  'primary',
  'primaryForeground',
  'secondary',
  'secondaryForeground',
  'muted',
  'mutedForeground',
  'accent',
  'accentForeground',
  'destructive',
  'destructiveForeground',
] as const

export const THEME_OUTLINE_TOKENS = ['border', 'input', 'ring'] as const

export const THEME_DATA_TOKENS = ['chart1', 'chart2', 'chart3', 'chart4', 'chart5'] as const

export const THEME_SIDEBAR_TOKENS = [
  'sidebar',
  'sidebarForeground',
  'sidebarPrimary',
  'sidebarPrimaryForeground',
  'sidebarAccent',
  'sidebarAccentForeground',
] as const

export const THEME_SIDEBAR_OUTLINE_TOKENS = ['sidebarBorder', 'sidebarRing'] as const

export const THEME_TOKENS = [
  ...THEME_SURFACE_TOKENS,
  ...THEME_SEMANTIC_TOKENS,
  ...THEME_OUTLINE_TOKENS,
  ...THEME_DATA_TOKENS,
  ...THEME_SIDEBAR_TOKENS,
  ...THEME_SIDEBAR_OUTLINE_TOKENS,
] as const

export const THEME_TOKEN_CATEGORIES = {
  DATA: 'data',
  OUTLINE: [['border', 'input', 'ring']],
  SEMANTIC: [
    ['primary', 'primaryForeground'],
    ['secondary', 'secondaryForeground'],
    ['muted', 'mutedForeground'],
    ['accent', 'accentForeground'],
    ['destructive', 'destructiveForeground'],
  ],
  SIDEBAR: 'sidebar',
  SIDEBAR_OUTLINE: 'sidebarOutline',
  SURFACE: [
    ['background', 'foreground'],
    ['card', 'cardForeground'],
    ['popover', 'popoverForeground'],
  ],
} as const

export const THEME_MODES = {
  DARK: 'dark',
  LIGHT: 'light',
} as const
