const siteMetadata = {
  title: 'thinkjrs.dev',
  author: 'Jason R. Stevens, CFA',
  headerTitle: 'thinkjrs.dev',
  description: 'A discretized collection of musings from thinkjrs.',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://thinkjrs.dev',
  siteRepo: 'https://github.com/thinkjrs/thinkjrs.dev',
  // Branch that production deploys from; used for "View on GitHub" links
  siteRepoBranch: 'main',
  siteLogo: '/static/images/avatar.jpg',
  image: '/static/images/avatar.jpg',
  socialBanner: '/static/images/twitter-card.png',
  email: 'jason@thinkjrs.dev',
  github: 'https://github.com/thinkjrs',
  twitter: 'https://x.com/thinkjrs',
  twitterHandle: '@thinkjrs',
  linkedin: 'https://www.linkedin.com/in/thinkjrs',
  locale: 'en-US',
  gtmId: 'GTM-MCCDBP5L',
  giscus: {
    // https://giscus.app/ — values come from Vercel environment variables
    repo: process.env.NEXT_PUBLIC_GISCUS_REPO as `${string}/${string}` | undefined,
    repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
    category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
    // The old script embed passed an invalid mapping, which giscus treats as "pathname".
    // Keep "pathname" so existing discussion threads stay attached to their posts.
    mapping: 'pathname',
    reactionsEnabled: '1',
    emitMetadata: '1',
    inputPosition: 'top',
    lang: 'en',
    theme: 'preferred_color_scheme',
    darkTheme: 'transparent_dark',
  },
} as const

export default siteMetadata
