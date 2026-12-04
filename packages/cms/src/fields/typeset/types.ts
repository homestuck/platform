import type * as CONSTANTS from './constants'

type TypesetTokenTextMany = (typeof CONSTANTS.TYPESET_TEXT_MANY_TOKENS)[number]
type TypesetTokenTextSingle = (typeof CONSTANTS.TYPESET_TEXT_SINGLE_TOKENS)[number]
type TypesetTokenNumber = (typeof CONSTANTS.TYPESET_NUMBER_TOKENS)[number]

export type TypesetToken = (typeof CONSTANTS.TYPESET_TOKENS)[number]

export type TypesetValues = Record<TypesetTokenTextMany, string[]> &
  Record<TypesetTokenTextSingle, string> &
  Record<TypesetTokenNumber, number>
