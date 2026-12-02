import siteMetadata from '@/data/siteMetadata'

const formatDate = (date: string, options?: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString(
    siteMetadata.locale,
    options ?? { year: 'numeric', month: 'long', day: 'numeric' }
  )

export default formatDate
