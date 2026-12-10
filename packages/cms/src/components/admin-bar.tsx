'use client'

import type { CustomTranslationsKeys, CustomTranslationsObject } from '#i18n/types'
import type { PayloadAdminBarProps, PayloadMeUser } from '@payloadcms/admin-bar'

import { useRouter, useSelectedLayoutSegments } from 'next/navigation'
import React, { useState } from 'react'

import { PayloadAdminBar } from '@payloadcms/admin-bar'
import { useTranslation } from '@payloadcms/ui'
import { cn } from 'cn'

import { getClientURL } from '#utils/getClientURL'

const Title: React.FC = () => <span>Dashboard</span>

export const AdminBar: React.FC<{
  adminBarProps?: PayloadAdminBarProps
}> = (props) => {
  const { adminBarProps } = props
  const [show, setShow] = useState(false)
  const segments = useSelectedLayoutSegments()
  const router = useRouter()
  const { t } = useTranslation<CustomTranslationsObject, CustomTranslationsKeys>()

  // const collection = segments[0] && segments[0] === 'story' ? 'story-pages' : 'pages'
  const collection = segments[0] ? 'pages' : 'pages'

  const onAuthChange = React.useCallback((user: PayloadMeUser) => {
    setShow(Boolean(user?.id))
  }, [])

  return (
    <div
      className={cn(
        'admin-bar bg-primary text-primary-foreground border-border w-full border-b-2 py-2',
        show ? 'block' : 'hidden',
      )}>
      <div className="@container px-2 lg:px-16">
        <PayloadAdminBar
          {...adminBarProps}
          classNames={{
            controls: 'font-medium',
            user: 'text-accent-foreground',
          }}
          cmsURL={getClientURL()}
          collectionLabels={{
            plural: t(`collections:${collection}:labelPlural`),
            singular: t(`collections:${collection}:labelSingular`),
          }}
          collectionSlug={collection}
          logo={<Title />}
          onAuthChange={onAuthChange}
          // oxlint-disable-next-line typescript/strict-void-return
          onPreviewExit={async () => {
            await fetch('/preview?action=exit')
            router.push('/')
            router.refresh()
          }}
          style={{
            backgroundColor: 'transparent',
            color: 'unset',
            padding: 0,
            position: 'relative',
            zIndex: 'unset',
          }}
        />
      </div>
    </div>
  )
}
