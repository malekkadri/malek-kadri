import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Expertise } from '@/lib/expertise'

export function ExpertiseCard({ item, index, compact = false }: { item: Expertise; index: number; compact?: boolean }) {
  const Icon = item.icon
  return <article className={`expertise-card ${compact ? 'expertise-card-compact' : ''}`} id={compact ? undefined : item.slug}>
    <div className="card-index"><span>0{index + 1}</span><Icon aria-hidden="true" /></div>
    <h3>{compact ? item.shortTitle : item.title}</h3><p>{item.description}</p>
    {!compact && <><ul>{item.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul><div className="tag-list">{item.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div><p className="related-projects"><span>Related work</span>{item.projects.join(' / ')}</p></>}
    {compact && <Link href={`/expertise#${item.slug}`}>View capability <ArrowUpRight aria-hidden="true" /></Link>}
  </article>
}
