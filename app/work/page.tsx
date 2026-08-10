import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { projects } from '@/lib/projects'
import { ProjectCard } from '@/components/project-card'

export default function WorkPage() { return <main><nav className="site-nav"><Link href="/" className="font-mono text-sm font-bold tracking-tight text-foreground">MK<span className="text-accent">/</span>26</Link><Link href="/" className="nav-back"><ArrowLeft className="size-4" /> Back home</Link></nav><section className="section shell"><p className="eyebrow">Archive / Selected work</p><h1 className="archive-title">Every project<br /><span>has a system behind it.</span></h1><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section></main> }
