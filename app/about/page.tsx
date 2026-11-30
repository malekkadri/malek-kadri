import type { Metadata } from 'next'
import Image from 'next/image'
import { Award, Languages, MapPin } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { EducationTimeline } from '@/components/education-timeline'
import { ProjectCta } from '@/components/project-cta'
import { certifications } from '@/lib/certifications'

export const metadata: Metadata = { title: 'About Malek Kadri — Software Engineer', description: 'Meet Malek Kadri, a software engineer in Tunis specializing in backend development, ERP, CRM, e-commerce and open source.' }

const principles = ['Understand business workflows before choosing the implementation.', 'Design maintainable solutions rather than isolated features.', 'Work across frontend, backend, data, APIs, and infrastructure.', 'Treat testing and production reliability as part of product engineering.', 'Integrate existing systems instead of adding another disconnected tool.']

export default function AboutPage() { return <main id="top"><Navbar /><header className="about-page-hero shell"><div><p className="eyebrow"><span>01</span>Professional profile</p><h1>Malek Kadri</h1><p className="about-role">Software Engineer<br />Backend &amp; Open Source</p><p className="about-introduction">Software engineer specializing in backend development for ERP, CRM and e-commerce platforms. I work with Symfony, Laravel, REST APIs, multi-tenant PostgreSQL applications, background jobs, message queues and third-party integrations. My focus is secure business logic, automated tests, CI/CD, data consistency and production reliability.</p><div className="about-quick-facts"><span><MapPin aria-hidden="true" />Tunis, Tunisia</span><span><Languages aria-hidden="true" />Arabic / French / English</span></div></div><div className="about-portrait"><Image src="/images/profile-image-cv-v2.png" alt="Malek Kadri, software engineer based in Tunis" fill priority sizes="(max-width: 767px) 100vw, 44vw" /><span>PROFILE / MK-26</span></div></header>
  <section className="section section-border shell philosophy"><div><p className="eyebrow"><span>02</span>Engineering philosophy</p><h2>Build around the way<br /><span>the business operates.</span></h2></div><ol>{principles.map((principle, index) => <li key={principle}><span>0{index + 1}</span><p>{principle}</p></li>)}</ol></section>
  <section className="section section-border shell"><div className="section-heading"><div><p className="eyebrow"><span>03</span>Education</p><h2>Technical foundation.</h2></div></div><EducationTimeline /></section>
  <section className="section section-border shell"><div className="section-heading"><div><p className="eyebrow"><span>04</span>Certifications</p><h2>Continued learning.</h2></div></div><div className="certification-grid">{certifications.map((item, index) => <article key={item}><Award aria-hidden="true" /><span>Certificate / 0{index + 1}</span><h3>{item}</h3></article>)}</div><div className="language-panel"><p className="eyebrow"><span>05</span>Languages</p><dl><div><dt>Arabic</dt><dd>Native</dd></div><div><dt>French</dt><dd>C1</dd></div><div><dt>English</dt><dd>C1</dd></div></dl></div></section><ProjectCta title="Looking for an engineer who stays close to the business?" linkLabel="Let's discuss the work" /><Footer /></main> }
