const steps = [
  ['Discover', 'Understand the problem, workflow, users, and existing systems.'], ['Design', 'Define the technical solution and integration approach.'],
  ['Build', 'Develop iteratively with maintainable architecture.'], ['Validate', 'Test security, quality, behavior, and integrations.'],
  ['Deploy', 'Configure the application and its production environment.'], ['Improve', 'Monitor, fix, and iterate where the product requires it.'],
] as const

export function ClientProcess() { return <section className="section section-border shell"><div className="section-heading"><div><p className="eyebrow"><span>08</span>Collaboration process</p><h2>From problem<br />to production.</h2></div><p className="section-note">A clear engineering process that keeps business requirements and technical decisions connected.</p></div><ol className="process-grid">{steps.map(([title, description], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></section> }
