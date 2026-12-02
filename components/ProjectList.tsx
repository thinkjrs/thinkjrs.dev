import Image from './Image'
import Link from './Link'
import type { Project } from '@/data/projectsData'

const domain = (href: string) => new URL(href).hostname.replace(/^www\./, '')

/** Stand-in thumbnail for projects without a screenshot, e.g. a GitHub repo */
function Tile({ label }: { label: string }) {
  const [owner, name] = label.includes('/') ? label.split('/') : ['', label]
  return (
    <div className="grid-paper-tile flex aspect-video w-full flex-col justify-end rounded-sm border border-rule bg-surface p-3 sm:w-40">
      {owner && <span className="font-mono text-[10px] text-muted">{owner}/</span>}
      <span className="font-mono text-sm font-semibold break-all text-ink">{name}</span>
    </div>
  )
}

/** Projects as a ledger: thumbnail, name, role, and link, with a one-line description */
export default function ProjectList({
  projects,
  withImages = true,
}: {
  projects: Project[]
  withImages?: boolean
}) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {projects.map((project) => {
        const where = project.label ?? domain(project.href)
        return (
          <li key={project.title}>
            <Link
              href={project.href}
              className="group grid items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)]"
            >
              {withImages &&
                (project.imgSrc ? (
                  <Image
                    src={project.imgSrc}
                    alt=""
                    width={320}
                    height={180}
                    className="aspect-video w-full rounded-sm border border-rule object-cover sm:w-40"
                  />
                ) : (
                  <Tile label={where} />
                ))}
              <div className={withImages ? '' : 'sm:col-span-2'}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  {project.role && (
                    <span className="font-mono text-xs text-accent">{project.role}</span>
                  )}
                  <span className="font-mono text-xs text-muted">{where} ↗</span>
                </div>
                <p className="mt-1 text-sm text-pretty text-graphite">{project.description}</p>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
