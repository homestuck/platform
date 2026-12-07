import type * as CONSTANTS from './constants'

export type ThemeToken = (typeof CONSTANTS.THEME_TOKENS)[number]

export type ThemeMode = (typeof CONSTANTS.THEME_MODES)[keyof typeof CONSTANTS.THEME_MODES]

export type ThemeTokenCategory = keyof typeof CONSTANTS.THEME_TOKEN_CATEGORIES

export type ThemeModeValues = Record<ThemeToken, string>

export type ThemeValues = Record<ThemeMode, ThemeModeValues>
