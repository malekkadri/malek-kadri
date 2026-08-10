import type { Metadata } from 'next'
import { Code2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { PageHero } from '@/components/page-hero'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Contact Malek Kadri — Full Stack Developer', description: 'Discuss a web application, ERP/CRM system, e-commerce platform, API integration, automation, DevOps, or existing production application with Malek Kadri.' }

export default function ContactPage() { return <main id="top"><Navbar /><PageHero index="01" label="Project inquiry" title={<>Tell me what<br /><span>you&apos;re building.</span></>} intro="If you're launching a product, improving an existing platform, connecting systems or automating a business workflow, let's discuss the technical approach." /><section className="contact-layout shell"><aside><h2>Start with the context.</h2><p>A useful first message can include the workflow, users, current software, integration constraints, and the outcome your team needs.</p><div className="contact-cards"><a href={`mailto:${site.email}`}><Mail aria-hidden="true" /><span>Email</span><strong>{site.email}</strong></a><a href={`tel:${site.phone.replaceAll(' ', '')}`}><Phone aria-hidden="true" /><span>Phone</span><strong>{site.phone}</strong></a><div><MapPin aria-hidden="true" /><span>Location</span><strong>{site.location}</strong></div><a href={site.github} target="_blank" rel="noreferrer"><Code2 aria-hidden="true" /><span>GitHub</span><strong>malek-kadri ↗</strong></a><a href={site.linkedin} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" /><span>LinkedIn</span><strong>malek-kadri ↗</strong></a></div></aside><div><p className="eyebrow"><span>02</span>Project details</p><ContactForm /></div></section><Footer /></main> }
