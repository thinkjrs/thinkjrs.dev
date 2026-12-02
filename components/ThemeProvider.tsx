'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ReactNode } from 'react'
import siteMetadata from '@/data/siteMetadata'

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme={siteMetadata.theme}>
      {children}
    </NextThemesProvider>
  )
}
