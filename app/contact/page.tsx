import type { Metadata } from 'next'
import { MapPin, Phone } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ContactPortrait } from '@/components/contact-portrait'
import { ContactForm } from '@/components/contact-form'
import { PageHero } from '@/components/page-hero'
import { site } from '@/lib/site'
import { TechnologyIcon } from '@/components/technology-icon'

export const metadata: Metadata = { title: 'Contact Malek Kadri — Software Engineer', description: 'Discuss a web application, ERP/CRM system, e-commerce platform, API integration, automation, DevOps, or existing production application with Malek Kadri.' }

export default function ContactPage() { return <main id="top"><Navbar /><PageHero index="01" label="Project inquiry" title={<>Tell me what<br /><span>you&apos;re building.</span></>} intro="If you're launching a product, improving an existing platform, connecting systems or automating a business workflow, let's discuss the technical approach." aside={<ContactPortrait />} /><section className="contact-layout shell"><aside><h2>Start with the context.</h2><p>A useful first message can include the workflow, users, current software, integration constraints, and the outcome your team needs.</p><div className="contact-cards"><a href={`mailto:${site.email}`}><TechnologyIcon name="Gmail" /><span>Email</span><strong>{site.email}</strong></a><a href={`tel:${site.phone.replaceAll(' ', '')}`}><Phone aria-hidden="true" /><span>Phone</span><strong>{site.phone}</strong></a><div><MapPin aria-hidden="true" /><span>Location</span><strong>{site.location}</strong></div><a href={site.github} target="_blank" rel="noreferrer"><TechnologyIcon name="GitHub" /><span>GitHub</span><strong>malekkadri ↗</strong></a><a href={site.linkedin} target="_blank" rel="noreferrer"><TechnologyIcon name="LinkedIn" /><span>LinkedIn</span><strong>malek-kadri ↗</strong></a></div></aside><div><p className="eyebrow"><span>02</span>Project details</p><ContactForm /></div></section><Footer /></main> }
