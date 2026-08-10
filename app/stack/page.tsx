import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ProjectCta } from '@/components/project-cta'
import { TechnologyGrid } from '@/components/technology-grid'

export const metadata: Metadata = { title: 'Technology Stack — Malek Kadri', description: 'The languages, frontend and backend frameworks, data systems, integrations, quality tools, and DevOps technologies used by Malek Kadri.' }

export default function StackPage() { return <main id="top"><Navbar /><PageHero index="01" label="Technology stack" title={<>Tools across<br /><span>the whole system.</span></>} intro="A broad, production-focused stack for interfaces, business logic, integrations, data, quality, delivery, and application maintenance." /><section className="section shell"><TechnologyGrid /></section><ProjectCta title="Need engineering across more than one layer?" linkLabel="Discuss the system" /><Footer /></main> }
