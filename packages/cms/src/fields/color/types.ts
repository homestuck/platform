import type * as CONSTANTS from './constants'

export type ColorFormat = (typeof CONSTANTS.COLOR_FORMATS)[keyof typeof CONSTANTS.COLOR_FORMATS]
