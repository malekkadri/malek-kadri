import { OrganizationLogo } from './organization-logo'
import { education } from '@/lib/education'

export function EducationTimeline() { return <div className="education-timeline">{education.map((item, index) => <article key={item.degree}><div className="timeline-marker"><OrganizationLogo src={item.logo} /></div><div><span>0{index + 1} / {item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p></div></article>)}</div> }
