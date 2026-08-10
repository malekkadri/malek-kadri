import { Navbar } from '@/components/navbar'
import { ProjectCard } from '@/components/project-card'
import { Contact } from '@/components/contact'
import { projects } from '@/lib/projects'

export default function WorkPage() {
  return <main id="top"><Navbar backHref="/" backLabel="Back home" /><section className="archive-hero shell"><p className="eyebrow"><span>Archive</span>Selected work / 2022—2026</p><h1>Every project<br /><span>has a system behind it.</span></h1><p>A complete selection of commerce experiences, operational tools, and business platforms shaped around real workflows.</p></section><section className="section shell archive-projects"><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section><Contact /></main>
}
