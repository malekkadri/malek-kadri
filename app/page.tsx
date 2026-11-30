import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Cable, CloudCog, GitBranch, RefreshCw, Repeat2, ShoppingCart } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { TechnologyMarquee } from '@/components/technology-marquee'
import { SectionHeading } from '@/components/section-heading'
import { ProjectCard } from '@/components/project-card'
import { ExpertiseCard } from '@/components/expertise-card'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { TechnologyGrid } from '@/components/technology-grid'
import { ClientProcess } from '@/components/client-process'
import { ProjectCta } from '@/components/project-cta'
import { Footer } from '@/components/footer'
import { featuredProjects } from '@/lib/projects'
import { expertise } from '@/lib/expertise'

export const metadata: Metadata = { title: 'Malek Kadri — Software Engineer — Backend & Open Source', description: 'Software engineer specializing in PHP, Symfony, Laravel, ERP/CRM, secure APIs, multi-tenant PostgreSQL applications and open-source contributions.' }

const problems = [
  { title: 'Manual business workflows', text: 'Transform repetitive administrative processes into maintainable applications and automated workflows.', icon: Repeat2 },
  { title: 'Disconnected systems', text: 'Connect websites, ERP systems, CRMs, platforms, and services using APIs, webhooks, and synchronization.', icon: Cable },
  { title: 'Complex e-commerce operations', text: 'Connect commerce to orders, payments, delivery, customer service, and ERP workflows.', icon: ShoppingCart },
  { title: 'Unreliable production applications', text: 'Debug, stabilize, and improve applications already used by customers and operational teams.', icon: RefreshCw },
  { title: 'Deployment and quality problems', text: 'Implement CI/CD, automated tests, static analysis, security checks, and reproducible workflows.', icon: GitBranch },
  { title: 'Data synchronization', text: 'Design reliable synchronization with idempotency, retries, resumable jobs, APIs and webhooks.', icon: CloudCog },
] as const

const pillars = [
  ['Product-oriented', 'Understand the workflow and business requirement before implementing the feature.'],
  ['Across the stack', 'Frontend, backend, APIs, databases, and infrastructure are considered as one system.'],
  ['Integration experience', 'Connect external services, marketplaces, platforms, and business systems with explicit contracts.'],
  ['Production mindset', 'Testing, performance, security, CI/CD, monitoring, and maintainability matter after launch.'],
  ['Existing systems', 'Comfortable debugging, stabilizing, and extending applications already running in production.'],
] as const

export default function Home() {
  return <main id="top"><Navbar /><Hero /><TechnologyMarquee />
    <section id="open-source" className="section section-border shell"><SectionHeading index="OSS" label="Open source" title="Contributing to the tools I use." note="Contribution figures from November 2026." /><div className="problems-grid">
<article><div><span>01 / SYMFONY</span><GitBranch aria-hidden="true" /></div><h3>Top 100 · #82</h3><p>42 merged Symfony core pull requests as of November 2026. Work across Messenger, DependencyInjection, HttpFoundation, PropertyAccess, ExpressionLanguage and Finder.</p><p><a href="https://github.com/symfony/symfony/pull/67547">Messenger #67547 ↗</a> · <a href="https://github.com/symfony/symfony/pull/68472">HttpFoundation #68472 ↗</a> · <a href="https://github.com/symfony/symfony/pull/68468">Finder #68468 ↗</a></p></article>
<article><div><span>02 / LARAVEL</span><GitBranch aria-hidden="true" /></div><h3>2 merged PRs</h3><p>Surveyor scalar JsonSerializable / array-shape inference and SFTP port typing in the official documentation.</p><p><a href="https://github.com/laravel/surveyor/pull/103">Surveyor #103 ↗</a> · <a href="https://github.com/laravel/docs/pull/11418">Docs #11418 ↗</a></p></article>
<article><div><span>03 / PHP</span><GitBranch aria-hidden="true" /></div><h3>7 merged docs PRs</h3><p>Documentation improvements for error handlers, streams, symlinks, Reflection, iconv, sockets and MySQLi. Proposed xxHash PGO build correction in PHP core (open as of November 2026).</p><p><a href="https://github.com/php/doc-en/pull/6143">Docs #6143 ↗</a> · <a href="https://github.com/php/php-src/pull/25716">PHP core #25716 ↗</a></p></article>
</div><a className="underlined-link" href="https://github.com/malekkadri">View GitHub profile <ArrowUpRight aria-hidden="true" /></a></section>
    <section className="section shell"><SectionHeading index="01" label="Business problems" title="Problems I can help you solve." note="The technology follows the operational problem — not the other way around." /><div className="problems-grid">{problems.map((problem, index) => { const Icon = problem.icon; return <article key={problem.title}><div><span>0{index + 1}</span><Icon aria-hidden="true" /></div><h3>{problem.title}</h3><p>{problem.text}</p></article> })}</div></section>
    <section className="section section-border shell"><SectionHeading index="02" label="Selected work" title="Systems with a purpose." note="Commerce experiences, operational tools, and connected platforms shaped around real workflows." /><div className="project-grid">{featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><Link href="/work" className="underlined-link">Explore all projects <ArrowUpRight /></Link></section>
    <ProjectCta />
    <section className="section section-border shell"><SectionHeading index="03" label="Core expertise" title="Engineering capabilities for real business systems." note="One engineering perspective across the product, application, integrations, and delivery environment." /><div className="expertise-grid expertise-preview">{expertise.slice(0, 6).map((item, index) => <ExpertiseCard key={item.slug} item={item} index={index} compact />)}</div><Link href="/expertise" className="underlined-link">Explore my expertise <ArrowUpRight /></Link></section>
    <section className="section section-border shell why-section"><div><p className="eyebrow"><span>04</span>Why work with me</p><h2>One engineer.<br /><span>The whole system.</span></h2></div><div className="pillars-list">{pillars.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section className="section section-border shell"><SectionHeading index="05" label="Experience preview" title="Engineering close to the business." note="Experience across commerce, CRM, operations, automation, and production application maintenance." /><ExperienceTimeline preview /><Link href="/experience" className="underlined-link">View full experience <ArrowUpRight /></Link></section>
    <section className="section section-border shell"><SectionHeading index="06" label="Stack preview" title="Broad enough for the system. Precise enough for the task." note="Languages, frameworks, platforms, and infrastructure selected around each application’s constraints." /><TechnologyGrid preview /><Link href="/stack" className="underlined-link">Explore the complete stack <ArrowUpRight /></Link></section>
    <ClientProcess /><ProjectCta title="Tell me what you're building." linkLabel="Start a conversation" /><Footer />
  </main>
}
