import type * as CONSTANTS from './constants'

type TypesetTokenTextSingle = (typeof CONSTANTS.TYPESET_TEXT_SINGLE_TOKENS)[number]
type TypesetTokenTextMany = (typeof CONSTANTS.TYPESET_TEXT_MANY_TOKENS)[number]
type TypesetTokenNumber = (typeof CONSTANTS.TYPESET_NUMBER_TOKENS)[number]

export type TypesetToken = (typeof CONSTANTS.TYPESET_TOKENS)[number]

export type TypesetValues = {
  [K in TypesetToken]:
    | (K extends TypesetTokenTextSingle ? string : never)
    | (K extends TypesetTokenTextMany ? string[] : never)
    | (K extends TypesetTokenNumber ? number : never)
}
