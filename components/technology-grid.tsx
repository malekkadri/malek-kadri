import { technologyGroups } from '@/lib/technologies'
import { TechnologyIcon } from './technology-icon'

export function TechnologyGrid({ preview = false }: { preview?: boolean }) {
  const groups = preview ? technologyGroups.slice(0, 4) : technologyGroups
  return <div className={`technology-groups ${preview ? 'technology-groups-preview' : ''}`}>{groups.map((group, groupIndex) => <section className="technology-group" key={group.name}>
    <header><span>0{groupIndex + 1}</span><div><h2>{group.name}</h2><p>{group.description}</p></div></header>
    <div className="technology-items">{group.technologies.map((technology) => <div className="technology-item" key={technology}><TechnologyIcon name={technology} /><span>{technology}</span></div>)}</div>
  </section>)}</div>
}
