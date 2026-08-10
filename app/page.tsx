import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { SectionHeading } from '@/components/section-heading'
import { ProjectCard } from '@/components/project-card'
import { About } from '@/components/about'
import { Experience } from '@/components/experience'
import { TechStack } from '@/components/tech-stack'
import { Contact } from '@/components/contact'
import { featuredProjects } from '@/lib/projects'

export default function Home() {
  return <main id="top"><Navbar /><Hero /><section id="work" className="section shell"><SectionHeading index="01" label="Selected work" title="Systems with a purpose." note="Websites and platforms built, maintained, and connected across commerce, operations, and business workflows." /><div className="project-grid">{featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><Link href="/work" className="underlined-link">Explore all projects <ArrowUpRight /></Link></section><About /><Experience /><TechStack /><Contact /></main>
}
