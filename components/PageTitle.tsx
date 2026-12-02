import type { ReactNode } from 'react'

type Props = {
  /** Small mono line above the title, e.g. "§ entries" */
  eyebrow?: ReactNode
  children: ReactNode
  description?: ReactNode
}

export default function PageTitle({ eyebrow, children, description }: Props) {
  return (
    <div className="pt-12 pb-10 sm:pt-16">
      {eyebrow && <p className="mb-4 label">{eyebrow}</p>}
      <h1 className="text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl md:text-5xl">
        {children}
      </h1>
      {description && (
        <p className="mt-4 max-w-2xl text-lg text-pretty text-graphite">{description}</p>
      )}
    </div>
  )
}
