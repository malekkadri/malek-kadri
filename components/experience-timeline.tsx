import { experience } from '@/lib/experience'
import { OrganizationLogo } from './organization-logo'
import { TechnologyIcon } from './technology-icon'

export function ExperienceTimeline({ preview = false }: { preview?: boolean }) {
  const entries = preview ? experience.slice(0, 4) : experience
  return <div className={`career-timeline ${preview ? 'career-preview' : ''}`}>{entries.map((item, index) => <article id={preview ? undefined : item.slug} key={item.company}>
    <div className="career-rail"><span>0{index + 1}</span></div>
    <header><time>{item.period}</time><p>{item.company}</p>{item.logo && <OrganizationLogo src={item.logo} className="career-company-logo" />}<h2>{item.role}</h2></header>
    <div className="career-content"><p className="career-summary">{item.summary}</p>{!preview && <><ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>{item.projects && <div className="career-projects"><span>Project highlights</span><div>{item.projects.join(' / ')}</div>{item.projects.includes('FranceExpertIsolation') && <div className="career-project-brand"><OrganizationLogo src="/images/france-expert-isolation.jpg" /><span>France Expert Isolation</span></div>}</div>}<div className="career-technologies">{item.technologies.map((technology) => <span key={technology}><TechnologyIcon name={technology} />{technology}</span>)}</div></>}</div>
  </article>)}</div>
}
