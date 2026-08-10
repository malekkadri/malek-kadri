import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProjectCard } from '@/components/project-card'
import { ProjectCta } from '@/components/project-cta'
import { projects } from '@/lib/projects'

export const metadata: Metadata = { title: 'Software Engineering Projects — Malek Kadri', description: 'Case studies in e-commerce, CRM, booking systems, field operations, APIs, integrations, and production software engineering.' }

export default function WorkPage() { return <main id="top"><Navbar /><section className="archive-hero shell"><p className="eyebrow"><span>Archive</span>Selected work / 2022—2026</p><h1>Every project<br /><span>has a system behind it.</span></h1><p>A selection of commerce experiences, operational tools, and business platforms shaped around real workflows.</p></section><section className="section shell archive-projects"><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section><ProjectCta /><Footer /></main> }
