import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function ProjectCta({ title = 'Have something similar to build?', linkLabel = "Let's talk" }: { title?: string; linkLabel?: string }) {
  return <section className="project-cta shell"><p>{title}</p><Link href="/contact">{linkLabel} <ArrowUpRight aria-hidden="true" /></Link></section>
}
