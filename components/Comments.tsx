'use client'

import Giscus from '@giscus/react'
import { useTheme } from 'next-themes'
import siteMetadata from '@/data/siteMetadata'

export default function Comments() {
  const { resolvedTheme } = useTheme()
  const config = siteMetadata.giscus

  // Without the repo settings (Vercel env vars) giscus can't load; render nothing.
  if (!config.repo || !config.repositoryId || !config.categoryId) return null

  return (
    <div id="comment" className="pt-6 pb-6 text-center text-gray-700 dark:text-gray-300">
      <Giscus
        repo={config.repo}
        repoId={config.repositoryId}
        category={config.category}
        categoryId={config.categoryId}
        mapping={config.mapping}
        reactionsEnabled={config.reactionsEnabled}
        emitMetadata={config.emitMetadata}
        inputPosition={config.inputPosition}
        lang={config.lang}
        theme={resolvedTheme === 'dark' ? config.darkTheme : config.theme}
        loading="lazy"
      />
    </div>
  )
}
