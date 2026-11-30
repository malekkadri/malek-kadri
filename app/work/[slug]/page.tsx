import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProjectVisual } from '@/components/project-visual'
import { ProjectCta } from '@/components/project-cta'
import { getProject, projects } from '@/lib/projects'

type PageProps = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> { const project = getProject((await params).slug); return project ? { title: `${project.name} — Software Engineering Case Study`, description: `${project.description} Malek Kadri’s contribution: ${project.role}` } : {} }

export default async function ProjectPage({ params }: PageProps) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  const index = projects.findIndex(({ slug }) => slug === project.slug)
  const nextProject = projects[(index + 1) % projects.length]
  return <main id="top"><Navbar /><article>
    <header className="case-hero shell"><p className="eyebrow"><span>Case study / 0{index + 1}</span>{project.category}</p><h1>{project.name}</h1><div className="case-intro"><p>{project.description}</p><a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">{project.slug === 'prisme-crm' ? 'Visit AuditVision' : 'Visit live website'} <ArrowUpRight /></a></div></header>
    <section className="case-visual shell" aria-label={`${project.name} project visual`}><ProjectVisual project={project} priority /></section>
    <section className="case-content shell"><aside className="case-facts"><dl><div><dt>Year</dt><dd>{project.year}</dd></div><div><dt>Type</dt><dd>{project.category}</dd></div><div><dt>Contribution</dt><dd>{project.role}</dd></div></dl><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></aside><div className="case-narrative">
      <div><span>01 / Overview</span><h2>The project</h2><p>{project.description}</p></div>
      <div><span>02 / Business context</span><h2>The workflow behind it</h2><p>{project.challenge}</p></div>
      <div><span>03 / Responsibilities</span><h2>My contribution</h2><p>{project.role}</p></div>
      <div><span>04 / Technical approach</span><h2>Engineering the solution</h2><p>{project.solution}</p></div>
      <div><span>05 / Architecture &amp; integrations</span><h2>Connected by design</h2><p>The implementation uses {project.stack.join(', ')} where relevant to connect the user-facing experience with its business workflows and supporting services.</p></div>
      <div><span>06 / Outcome</span><h2>What it enabled</h2><p>{project.outcome}</p></div>
    </div></section>
    <nav className="next-project shell" aria-label="Next project"><span>Next case study</span><Link href={`/work/${nextProject.slug}`}>{nextProject.name}<ArrowUpRight /></Link></nav>
  </article><ProjectCta /><Footer /></main>
}
