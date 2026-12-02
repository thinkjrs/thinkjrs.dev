import type { StaticImageData } from 'next/image'
import Image from './Image'
import Link from './Link'

type Props = {
  title: string
  description: string
  imgSrc?: StaticImageData | string
  href?: string
}

export default function Card({ title, description, imgSrc, href }: Props) {
  const image = imgSrc && (
    <Image
      alt={title}
      src={imgSrc}
      className="object-cover object-center md:h-36 lg:h-48"
      width={544}
      height={306}
    />
  )

  return (
    <div className="md p-4 md:w-1/2" style={{ maxWidth: '544px' }}>
      <div
        className={`${
          imgSrc && 'h-full'
        } overflow-hidden rounded-md border-2 border-gray-200/60 dark:border-gray-700`}
      >
        {image &&
          (href ? (
            <Link href={href} aria-label={`Link to ${title}`}>
              {image}
            </Link>
          ) : (
            image
          ))}
        <div className="p-6">
          <h2 className="mb-3 text-2xl leading-8 font-bold tracking-tight">
            {href ? (
              <Link href={href} aria-label={`Link to ${title}`}>
                {title}
              </Link>
            ) : (
              title
            )}
          </h2>
          <p className="prose mb-3 max-w-none text-gray-500 dark:text-gray-400">{description}</p>
          {href && (
            <Link
              href={href}
              className="text-base leading-6 font-medium text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
              aria-label={`Link to ${title}`}
            >
              Learn more &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
