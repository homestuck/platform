'use client'
import type { CustomTranslationsKeys, CustomTranslationsObject } from '#i18n/types'

import { useTranslation } from '@payloadcms/ui'

export const Description = ({ translationKey }: { translationKey: CustomTranslationsKeys }) => {
  const { t } = useTranslation<CustomTranslationsObject, CustomTranslationsKeys>()

  return t(translationKey)
}
