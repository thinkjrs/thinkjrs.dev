import b00stImage from '../public/static/images/b00st_screen.webp'
import grupoImage from '../public/static/images/grupo-0x2a.webp'
import reconditeImage from '../public/static/images/recondite-capital.webp'
import rustWithJasonImage from '../public/static/images/rust-with-jason.webp'
import lottaImage from '../public/static/images/lotta-moberg-phd-cfa.webp'
import stevensServicesImage from '../public/static/images/stevens-services.jpg'

import type { StaticImageData } from 'next/image'

export type Project = {
  title: string
  description: string
  href: string
  /** My part in it, e.g. "Founder" or "Author" */
  role?: string
  /** Shown instead of the domain, e.g. "thinkjrs/cutup" for a GitHub repo */
  label?: string
  /** Screenshot; projects without one get a notebook-style tile */
  imgSrc?: StaticImageData
}

const projectsData: Project[] = [
  {
    title: 'b00st.com',
    role: 'Co-founder & CTO',
    description:
      'Advertising software and a managed ad team for music and entertainment, running campaigns on Meta, Google, YouTube, TikTok, Spotify, streaming TV, and more from one budget.',
    imgSrc: b00stImage,
    href: 'https://b00st.com',
  },
  {
    title: 'Grupo 0x2a',
    role: 'Founder',
    description:
      'My Colombian software and media company, focused on organic marketing, SaaS, and digital production.',
    imgSrc: grupoImage,
    href: 'https://grupo0x2a.com',
  },
  {
    title: 'Recondite Capital',
    role: 'Principal',
    description:
      'Transforming obscurity into value: bespoke financial software, research, and asset valuation services for the modern financial industry.',
    imgSrc: reconditeImage,
    href: 'https://reconditecapital.com',
  },
  {
    title: 'Rust With Jason',
    role: 'Author',
    description:
      'A hands-on guide to Rust for experienced developers and beginners alike, available as an ebook, a print book, an app, and full code examples.',
    imgSrc: rustWithJasonImage,
    href: 'https://rustwithjason.com',
  },
  {
    title: 'cutup',
    role: 'Author',
    description:
      'A Rust library for portfolio allocation strategies, with implementations of mean-variance optimization, hierarchical risk parity, and equal weighting.',
    label: 'thinkjrs/cutup',
    href: 'https://github.com/thinkjrs/cutup',
  },
  {
    title: 'promo-button',
    role: 'Author',
    description:
      'One button to rule them all: add marketing superpowers to an app with a few lines of code. Open source from Tincre.',
    label: 'Tincre/promo-button',
    href: 'https://github.com/Tincre/promo-button',
  },
  {
    title: 'Stevens Services LLC',
    description: `Whether it's lawn and landscape, snow and ice management, or construction and remodeling, Stevens Services brings an experienced team to solve customer challenges. Let them help solve yours.`,
    imgSrc: stevensServicesImage,
    href: 'https://stevens-services.com',
  },
  {
    title: 'lottamoberg.com',
    description: `Lotta Moberg, PhD, CFA's site for blog, opinion, research, and media posts.`,
    imgSrc: lottaImage,
    href: 'https://lottamoberg.com',
  },
]

export default projectsData
