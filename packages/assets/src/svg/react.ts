import type {
  RawSVG,
  SVGComponent,
  SVGComponentProps,
  SVGKey,
  SVGReactCatalog,
  SVGSlug,
} from '../types'

import React from 'react'

import { toPascalCase } from '@homestuck/utils/toPascalCase'

import svgFromJson from '../data/svg.json'

const svgComponent = (_: SVGComponentProps) => React.createElement('svg')

// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const svgCatalog: Record<SVGKey, SVGComponent> = Object.fromEntries(
  Object.keys(svgFromJson as Record<SVGSlug, RawSVG>).map((Key) => [
    toPascalCase(Key),
    svgComponent,
  ]),
) as Record<SVGKey, SVGComponent> satisfies SVGReactCatalog

export default svgCatalog
