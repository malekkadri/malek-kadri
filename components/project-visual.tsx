import Image from 'next/image'
import type { Project } from '@/lib/projects'

export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <div className="project-visual" style={{ '--project-color': project.color ?? '#a8e6cf' } as React.CSSProperties}>
      <div className="browser-bar" aria-hidden="true"><span /><span /><span /><i>{project.url.replace('https://', '')}</i></div>
      {project.image ? (
        <Image src={project.image} alt={project.imageAlt} fill priority={priority} sizes="(max-width: 767px) 100vw, 60vw" className="project-image" />
      ) : (
        <div className="project-placeholder" role="img" aria-label={project.imageAlt}>
          <span className="placeholder-index">{project.slug.slice(0, 2).toUpperCase()} / {project.year}</span>
          <strong>{project.name}</strong>
          <span className="placeholder-type">{project.category} · Digital system</span>
        </div>
      )}
    </div>
  )
}
