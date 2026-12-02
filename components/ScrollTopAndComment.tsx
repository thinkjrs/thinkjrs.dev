'use client'

import { useEffect, useState } from 'react'

export default function ScrollTopAndComment() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleWindowScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [])

  const buttonClass =
    'border-rule bg-surface hover:text-ink rounded-sm border px-2 py-1 font-mono text-xs text-muted shadow-xs transition-colors'

  return (
    <div
      className={`fixed right-6 bottom-6 z-10 hidden flex-col items-end gap-2 transition-opacity ${
        show ? 'md:flex' : 'md:hidden'
      }`}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => document.getElementById('comment')?.scrollIntoView({ behavior: 'smooth' })}
      >
        ↓ comments
      </button>
      <button
        type="button"
        className={buttonClass}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑ top
      </button>
    </div>
  )
}
