import { experience } from '@/lib/experience'
import { TechnologyIcon } from './technology-icon'

export function ExperienceTimeline({ preview = false }: { preview?: boolean }) {
  const entries = preview ? experience.slice(0, 4) : experience
  return <div className={`career-timeline ${preview ? 'career-preview' : ''}`}>{entries.map((item, index) => <article id={preview ? undefined : item.slug} key={item.company}>
    <div className="career-rail"><span>0{index + 1}</span></div>
    <header><time>{item.period}</time><p>{item.company}</p><h2>{item.role}</h2></header>
    <div className="career-content"><p className="career-summary">{item.summary}</p>{!preview && <><ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>{item.projects && <p className="career-projects"><span>Project highlights</span>{item.projects.join(' / ')}</p>}<div className="career-technologies">{item.technologies.map((technology) => <span key={technology}><TechnologyIcon name={technology} />{technology}</span>)}</div></>}</div>
  </article>)}</div>
}
