'use client'

import { useRef, useState, type ComponentProps } from 'react'

/** Code block with a copy button; keeps Shiki's data attributes on <pre> */
export default function Pre({ children, ...props }: ComponentProps<'pre'>) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  const onCopy = () => {
    navigator.clipboard.writeText(preRef.current?.textContent ?? '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative">
      <button
        aria-label="Copy code"
        type="button"
        onClick={onCopy}
        className="absolute top-2 right-2 rounded-sm border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink focus-visible:opacity-100"
      >
        {copied ? 'copied' : 'copy'}
      </button>
      <pre ref={preRef} {...props}>
        {children}
      </pre>
    </div>
  )
}
