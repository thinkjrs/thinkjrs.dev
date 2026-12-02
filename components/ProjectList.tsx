import Image from './Image'
import Link from './Link'
import type { Project } from '@/data/projectsData'

const domain = (href: string) => new URL(href).hostname.replace(/^www\./, '')

/** Projects as a ledger: thumbnail, name and domain, one-line description */
export default function ProjectList({
  projects,
  withImages = true,
}: {
  projects: Project[]
  withImages?: boolean
}) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {projects.map((project) => (
        <li key={project.title}>
          <Link
            href={project.href}
            className="group grid items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)]"
          >
            {withImages && (
              <Image
                src={project.imgSrc}
                alt=""
                width={320}
                height={180}
                className="aspect-video w-full rounded-sm border border-rule object-cover sm:w-40"
              />
            )}
            <div className={withImages ? '' : 'sm:col-span-2'}>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-muted">{domain(project.href)} ↗</span>
              </div>
              <p className="mt-1 text-sm text-pretty text-graphite">{project.description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
