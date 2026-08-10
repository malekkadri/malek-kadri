import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { ProjectCta } from '@/components/project-cta'

export const metadata: Metadata = { title: 'Professional Experience — Malek Kadri', description: 'Malek Kadri’s full-stack engineering experience across e-commerce, ERP, CRM, operational platforms, integrations, automation, mobile, and CI/CD.' }

export default function ExperiencePage() { return <main id="top"><Navbar /><PageHero index="01" label="Professional experience" title={<>Across the stack.<br /><span>Close to production.</span></>} intro="A career working on software that supports commerce, customer operations, internal teams, field services, automation, and real-time workflows." /><section className="section shell"><ExperienceTimeline /></section><ProjectCta title="Need an engineer comfortable with existing systems?" linkLabel="Start a conversation" /><Footer /></main> }
