import React from 'react'

import { cn } from 'cn'

const createIcon =
  (baseClassName: string, pathSizes: { 16: string; 24: string }) =>
  ({
    className,
    sizeVariant = 'default',
  }: {
    readonly className?: string
    readonly sizeVariant?: 'default' | 'small'
  }) => {
    const size = sizeVariant === 'small' ? 16 : 24
    return (
      <svg
        className={cn([baseClassName, className])}
        fill="none"
        height={size}
        viewBox={`0 0 ${String(size)} ${String(size)}`}
        width={size}
        strokeLinecap="round"
        xmlns="http://www.w3.org/2000/svg">
        <path clipRule="evenodd" d={pathSizes[size]} fill="currentColor" fillRule="evenodd" />
      </svg>
    )
  }
createIcon.displayName = 'Icon'

export const PageIcon = createIcon('icon icon--page', {
  16: 'M3 3h10a1 1 0 011 1v8a1 1 0 01-1 1h-10a1 1 0 01-1-1v-8a1 1 0 011-1zM3.5 4a.5.5 0 00-.5.5v.5h1v-1h-.5zM5 4v1h1v-1h-1zM7 4v1h6v-.5a.5.5 0 00-.5-.5h-5.5zM3 6v5.5a.5.5 0 00.5.5h9a.5.5 0 00.5-.5v-5.5h-10zM8 6.5a2.5 2.5 0 012.5 2.5 2.5 2.5 0 01-2.5 2.5 2.5 2.5 0 01-2.5-2.5 2.5 2.5 0 012.5-2.5zM8 7a1.5 3.5 0 00-.75 1.75h1.5a1.5 3.5 0 00-.75-1.75zM8 11a1.5 3.5 0 00.75-1.75h-1.5a1.5 3.5 0 00.75 1.75zM6 8.75h.75a1.5 3.5 0 01.75-1.75 3 3.5 0 00-1.5 1.75zM9.25 8.75h.75a3 3.5 0 00-1.5-1.75 1.5 3.5 0 01.75 1.75zM6.75 9.25h-.75a3 3.5 0 001.5 1.75 1.5 3.5 0 01-.75-1.75zM10 9.25h-.75a1.5 3.5 0 01-.75 1.75 3 3.5 0 001.5-1.75z',
  24: 'M6.5 7H17.5A1.5 1.5 0 0119 8.5V15.5A1.5 1.5 0 0117.5 17H6.5A1.5 1.5 0 015 15.5V8.5A1.5 1.5 0 016.5 7zM7 8A1 1 0 006 9H7V8zM8 8V9H9V8H8zM10 8V9H18A1 1 0 0017 8H10zM6 10V15A1 1 0 007 16H17A1 1 0 0018 15V10H6z',
})

export const StoryIcon = createIcon('icon icon--story', {
  16: 'M4.5 2.5H12A1 1 0 0113 3.5V12.5A1 1 0 0112 13.5H4.5A1.5 1.5 0 013 12V4A1.5 1.5 0 014.5 2.5zM4.5 3.5A.5.5 0 004 4V10.585A1.5 1.5 0 014.5 10.5H12V3.5H4.5zM4.5 12.5H12V11.5H4.5A.5.5 0 004.5 12.5zM5.75 4.5H10.25A.75.75 0 0110.25 6H5.75A.75.75 0 015.75 4.5z',
  24: 'M8 5H16.5A1.5 1.5 0 0118 6.5V17.5A1.5 1.5 0 0116.5 19H8A2 2 0 016 17V7A2 2 0 018 5zM8 6A1 1 0 007 7V15.757A2 2 0 018 15.5H17V6.5A.5.5 0 0016.5 6H8zM7.75 18H16.5A.5.5 0 0017 17.5V16.5H7.75A.75.75 0 007.75 18zM9 7.5H15A1 1 0 0115 9.5H9A1 1 0 019 7.5z',
})

export const StoryPageIcon = createIcon('icon icon--story-page', {
  16: 'M2 2H6.5A1.5 1.5 0 018 3 1.5 1.5 0 019.5 2H14A1 1 0 0115 3V12A1 1 0 0114 13H9.5A1.5 1.5 0 008 14 1.5 1.5 0 006.5 13H2A1 1 0 011 12V3A1 1 0 012 2ZM2 3V12H6.5A2.5 2.5 0 017.5 12.165V4A1 1 0 006.5 3ZM9.5 3A1 1 90 008.5 4V12.165A2.5 2.5 90 019.5 12H14V3ZM3.5 4h2.5a.5 .5 0 01 0 1h-2.5a.5 .5 0 01 0 -1zM3.5 6h2.5a.5 .5 0 01 0 1h-2.5a.5 .5 0 01 0 -1zM10 4h2.5a.5 .5 0 01 0 1h-2.5a.5 .5 0 01 0 -1zM10 6h2.5a.5 .5 0 01 0 1h-2.5a.5 .5 0 01 0 -1z',
  24: 'M4 5h6a2 1.5 0 012 1 2 1.5 0 012-1h6a1 1 0 011 1V18a1 1 0 01-1 1H14a2 1.5 0 00-2 1 2 1.5 0 00-2-1H4A1 1 0 013 18V6A1 1 0 014 5ZM4 6V18h6a2 1.5 0 011.5.4V7A1.5 1 0 0010 6ZM14 6A1 1.5 90 0012.5 7V18.4A1.5 2 90 0114 18h6V6ZM5.5 7.5H10a.5.5 0 010 1H5.5a.5.5 0 010-1Zm0 2H10a.5.5 0 010 1H5.5a.5.5 0 010-1Zm8.5-2h4.5a.5.5 0 010 1H14a.5.5 0 010-1Zm0 2h4.5a.5.5 0 010 1H14a.5.5 0 010-1Z',
})

export const UserIcon = createIcon('icon icon--user', {
  16: 'M6 5a2 2 90 014 0A2 2 90 016 5ZM5 5a3 3 90 006 0A3 3 90 005 5M4 14V12.5a2 2 90 012-2h4a2 2 90 012 2V14a.5.5 90 001 0V12.5a3 3 90 00-3-3H6a3 3 90 00-3 3V14a.5.5 90 001 0Z',
  24: 'M8.5 7a3.5 3.5 0 017 0 3.5 3.5 0 01-7 0Zm-1 0a4.5 4.5 0 009 0 4.5 4.5 0 00-9 0m-2 14V19A3.5 3.5 0 019 15.5h6A3.5 3.5 0 0118.5 19v2a.5.5 0 001 0V19A4.5 4.5 0 0015 14.5H9A4.5 4.5 0 004.5 19v2a.5.5 0 001 0Z',
})

export const TypesetIcon = createIcon('icon icon--typeset', {
  16: '',
  24: '',
})

export const ContributorIcon = createIcon('icon icon--contributor', {
  16: '',
  24: '',
})

export const ThemeIcon = createIcon('icon icon--theme', {
  16: '',
  24: 'M7 21A4 4 0 013 17V5A2 2 0 015 3H9a2 2 0 012 2V8l2.3-2.3a2.4 2.4 0 013.404.004L18.6 7.6a2.4 2.4 0 01.026 3.434L16.7 13H19a2 2 0 012 2v4a2 2 0 01-2 2H7ZM10 5A1 1 0 009 4H5A1 1 0 004 5V17a3 3 0 006 0Zm1 4.414V17a4 4 0 01-.011.297l6.93-6.97a1.4 1.4 0 00-.026-2.02L15.997 6.411a1.4 1.4 0 00-1.99-.004L11 9.414ZM9.646 20H19a1 1 0 001-1V15a1 1 0 00-1-1H15.7ZM6.5 17a.5.5 0 011 0 .5.5 0 01-1 0Z',
})

export const AudioIcon = createIcon('icon icon--audio', {
  16: '',
  24: 'M19.218 18.718a9.5 9.5 0 000-13.436A.5.5 0 0018.5 6a8.5 8.5 0 010 12 .5.5 0 00.718.718ZM15.854 8.646a.5.5 0 00-.708.708 4.5 4.5 0 010 5.292.5.5 0 00.708.708 5.5 5.5 0 000-6.708ZM2 15a1 1 0 001 1H5.416a1.4 1.4 0 01.997.413l3.383 3.384A.705.705 0 0011 19.298V4.702A.705.705 0 009.797 4.204L6.413 7.587A1.4 1.4 0 015.416 8H3A1 1 0 002 9Z',
})
