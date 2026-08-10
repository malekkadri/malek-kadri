'use client'

import Link from 'next/link'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Project } from '@/lib/projects'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card group">
      <div className="flex items-center justify-between border-b border-border/70 pb-4">
        <span className="font-mono text-xs text-accent">0{index + 1}</span>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{project.category}</span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-10 pt-6">
        <div>
          <div className="mb-5 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">{project.name}</h3>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">{project.description}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 3).map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
          <Link className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" href={`/work/${project.slug}`}>View <span className="sr-only">{project.name}</span></Link>
        </div>
      </div>
    </article>
  )
}

export function LiveLink({ url }: { url: string }) {
  return <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"><ExternalLink aria-hidden="true" className="size-4" /> Open live site</a>
}
