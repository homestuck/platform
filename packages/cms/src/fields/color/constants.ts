export const COLOR_FORMATS = [
  // CMYK: 'cmyk',
  { label: 'HSL', value: 'hsl' },
  { label: 'HSB', value: 'hsb' },
  // { label: 'HSV', value: 'hsv' },
  // HWB: 'hwb',
  { label: 'HEX', value: 'hex' },
  { label: 'OKLCH', value: 'oklch' },
  // Oklab: 'lab',
  { label: 'RGB', value: 'rgb' },
] as const

export const COLOR_FIELD_COMPONENT_PATH =
  '@homestuck/cms/fields/color/components/color-field#ColorField' as const
