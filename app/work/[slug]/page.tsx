import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '@/lib/projects'
import { LiveLink } from '@/components/project-card'
import { SitePreview } from '@/components/site-preview'
import { notFound } from 'next/navigation'

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  return <main><nav className="site-nav"><Link href="/" className="font-mono text-sm font-bold tracking-tight text-foreground">MK<span className="text-accent">/</span>26</Link><Link href="/work" className="nav-back"><ArrowLeft className="size-4" /> All projects</Link></nav><section className="project-hero shell"><p className="eyebrow">{project.category} / {project.year}</p><h1>{project.name}</h1><div className="project-intro"><p>{project.description}</p><LiveLink url={project.url} /></div></section><section className="shell project-detail-grid"><div className="project-facts"><div><span>Role</span><p>{project.role}</p></div><div><span>Stack</span><div className="flex flex-wrap gap-2">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div><div><span>Outcome</span><p>{project.outcome}</p></div></div><SitePreview url={project.url} name={project.name} /></section><section className="shell project-next"><Link href="/" className="underlined-link">Back to portfolio <ArrowUpRight className="size-4" /></Link></section></main>
}
