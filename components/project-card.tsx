import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects'
import { ProjectVisual } from '@/components/project-visual'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card group ${project.featured ? 'project-card-featured' : ''}`}>
      <Link href={`/work/${project.slug}`} className="project-visual-link" aria-label={`View ${project.name} case study`}>
        <ProjectVisual project={project} priority={index === 0} />
      </Link>
      <div className="project-card-body">
        <div className="project-meta"><span>0{index + 1}</span><span>{project.category}</span><span>{project.year}</span></div>
        <div className="project-title-row"><h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3><ArrowUpRight aria-hidden="true" className="project-arrow" /></div>
        <p>{project.description}</p>
        <p className="project-contribution"><span>Contribution</span>{project.role}</p>
        <div className="project-card-footer"><div className="tag-list">{project.stack.slice(0, 4).map((item) => <span className="tag" key={item}>{item}</span>)}</div><Link className="case-link" href={`/work/${project.slug}`}>Case study <ArrowUpRight aria-hidden="true" /></Link></div>
      </div>
    </article>
  )
}
