import siteMetadata from '@/data/siteMetadata'

/** Long form, e.g. "October 31, 2025" (UTC so build machines in any time zone agree) */
const formatDate = (date: string, options?: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString(siteMetadata.locale, {
    timeZone: 'UTC',
    ...(options ?? { year: 'numeric', month: 'long', day: 'numeric' }),
  })

/** Notebook form, e.g. "2025-10-31" */
export const isoDate = (date: string) => date.slice(0, 10)

/** Entry number, e.g. 7 -> "007" */
export const entryNumber = (n?: number) => (n ? String(n).padStart(3, '0') : '—')

export default formatDate
