const groups = [
  { name: 'Frontend', index: 'A', items: ['TypeScript', 'JavaScript', 'React', 'Next.js'] },
  { name: 'Backend', index: 'B', items: ['PHP', 'Symfony', 'Laravel', 'Java', 'Spring Boot', '.NET'] },
  { name: 'Data', index: 'C', items: ['PostgreSQL', 'MySQL', 'Redis', 'SQL Server'] },
  { name: 'DevOps / Cloud', index: 'D', items: ['Docker', 'Kubernetes', 'Jenkins', 'NGINX'] },
  { name: 'Platforms & tools', index: 'E', items: ['Magento 2', 'WordPress', 'OutSystems', 'REST APIs', 'Webhooks'] },
]
export function TechStack() { return <section id="stack" className="section section-border shell"><div className="stack-intro reveal"><p className="eyebrow"><span>04</span>Technical stack</p><h2>Tools chosen for<br /><span>the system.</span></h2><p>Languages, frameworks, platforms, and infrastructure used across the work in this portfolio.</p></div><div className="stack-grid">{groups.map((group) => <article className="stack-group reveal" key={group.name}><div><span>{group.index}</span><h3>{group.name}</h3></div><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section> }
