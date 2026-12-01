import type { RawSVG } from '../types'

import { readFileSync } from 'node:fs'

import { SVG_DATA_FILE } from '../constants'

// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const getSvgData = JSON.parse(readFileSync(SVG_DATA_FILE, 'utf8')) as Record<string, RawSVG>
