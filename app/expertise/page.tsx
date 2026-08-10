import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ExpertiseCard } from '@/components/expertise-card'
import { ProjectCta } from '@/components/project-cta'
import { expertise } from '@/lib/expertise'

export const metadata: Metadata = { title: 'Full Stack Development & Software Engineering — Malek Kadri', description: 'Full-stack applications, ERP and CRM workflows, e-commerce, APIs, automation, DevOps, and application modernization for real business systems.' }

export default function ExpertisePage() { return <main id="top"><Navbar /><PageHero index="01" label="Expertise" title={<>Engineering capabilities<br /><span>for real business systems.</span></>} intro="Build new products, connect operational systems, automate workflows, or improve software already running in production." /><section className="section shell"><div className="expertise-grid expertise-full">{expertise.map((item, index) => <ExpertiseCard key={item.slug} item={item} index={index} />)}</div></section><ProjectCta title="Have a business system to build or improve?" linkLabel="Tell me about your project" /><Footer /></main> }
