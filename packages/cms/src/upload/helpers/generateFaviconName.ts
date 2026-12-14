import type { GenerateImageName } from 'payload'

export const generateFaviconName: GenerateImageName = ({ originalName, sizeName, extension }) =>
  `${originalName}_${sizeName}.${extension}`
