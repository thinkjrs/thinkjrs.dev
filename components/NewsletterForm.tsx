'use client'

import { useRef, useState, type FormEvent } from 'react'

export default function NewsletterForm({ title = 'Get new entries by email' }: { title?: string }) {
  const inputEl = useRef<HTMLInputElement>(null)
  const [error, setError] = useState(false)
  const [message, setMessage] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const res = await fetch('/api/buttondown', {
      body: JSON.stringify({ email: inputEl.current?.value }),
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
    })

    const { error } = await res.json()
    if (error) {
      setError(true)
      setMessage('Your e-mail address is invalid or you are already subscribed!')
      return
    }

    if (inputEl.current) inputEl.current.value = ''
    setError(false)
    setSubscribed(true)
    setMessage('Subscribed. Thanks!')
  }

  return (
    <div>
      <p className="font-semibold tracking-tight text-ink">{title}</p>
      <p className="mt-1 text-sm text-graphite">
        Occasional notes on Rust, TypeScript, Python, finance, and building on the web.
      </p>
      <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={subscribe}>
        <label className="sr-only" htmlFor="email-input">
          Email address
        </label>
        <input
          autoComplete="email"
          className="w-full rounded-md border border-rule-strong bg-surface px-3 py-2 font-mono text-sm text-ink outline-none focus:border-accent sm:max-w-xs"
          id="email-input"
          name="email"
          placeholder={subscribed ? 'subscribed ✓' : 'you@example.com'}
          ref={inputEl}
          required
          type="email"
          disabled={subscribed}
        />
        <button
          className="rounded-md bg-ink px-4 py-2 font-mono text-sm font-medium text-paper transition-opacity hover:opacity-85 disabled:cursor-default disabled:opacity-60"
          type="submit"
          disabled={subscribed}
        >
          {subscribed ? 'thank you' : 'subscribe'}
        </button>
      </form>
      {message && (
        <p
          className={`mt-2 font-mono text-xs ${error ? 'text-accent' : 'text-graphite'}`}
          role="status"
        >
          {message}
        </p>
      )}
    </div>
  )
}

export const BlogNewsletterForm = ({ title }: { title?: string }) => (
  <div className="not-prose my-10 rounded-md border border-dashed border-rule-strong bg-surface p-6 sm:p-8">
    <NewsletterForm title={title} />
  </div>
)
