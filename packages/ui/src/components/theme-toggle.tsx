'use client'

import type { ThemeMode } from '#providers/ThemeModeProvider'

import React from 'react'

import { cn } from 'cn'
import { Moon, Sun } from 'lucide-react'

import { useThemeMode } from '#providers/ThemeModeProvider'
import { buttonVariants } from '#ui/button'

type ThemeToggleVariant = 'default' | 'outline' | 'ghost'
type ThemeToggleSize = 'default' | 'icon'

export type ThemeToggleProps = {
  variant?: ThemeToggleVariant
  size?: ThemeToggleSize
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export const ThemeToggle = ({
  variant = 'ghost',
  size = 'icon',
  className,
  ...props
}: ThemeToggleProps) => {
  const { setThemeMode, resolvedThemeMode: themeMode } = useThemeMode()

  const isDark = themeMode === 'dark'

  const handleSetThemeMode = (value: ThemeMode) => {
    setThemeMode(value)
  }

  const icon = isDark ? <Moon className="size-4" /> : <Sun className="size-4" />

  return (
    <button
      type="button"
      onClick={() => handleSetThemeMode(themeMode === 'light' ? 'dark' : 'light')}
      className={cn(buttonVariants({ size, variant }), className)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      {...props}>
      {icon}
      {size === 'default' ? <span>{isDark ? 'Dark mode' : 'Light mode'}</span> : null}
    </button>
  )
}
