import { ArrowUpRight, GitPullRequest } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { TechnologyIcon } from './technology-icon'
import { getContributions } from '@/lib/github-contributions'

export async function OpenSourceActivity() {
  const contributions = await getContributions()
  return <section id="open-source" className="section section-border shell">
    <SectionHeading index="OSS" label="Open source" title="Contributing to the tools I use." note="Public merged pull requests from GitHub. Refreshed on demand after the one-hour cache expires." />
    <div className="problems-grid">
      {contributions.map(item => <article key={item.key}>
        <div><span>{item.label.toUpperCase()} / {item.live ? 'GITHUB' : 'CV SNAPSHOT'}</span><TechnologyIcon name={item.label} /></div>
        <h3>{item.count} merged PR{item.count === 1 ? '' : 's'}</h3>
        <p>{item.detail}{!item.live && ' · November 2026 snapshot; live data unavailable.'}</p>
        {item.recent && <p style={{ overflowWrap: 'anywhere', marginTop: 12 }}><a href={item.recent.url} target="_blank" rel="noreferrer"><GitPullRequest size={15} style={{ display: 'inline', verticalAlign: 'middle' }} aria-hidden="true" /> {item.recent.title}</a></p>}
        <a className="underlined-link" href={item.searchUrl} target="_blank" rel="noreferrer" style={{ marginTop: 20 }}>View merged PRs <ArrowUpRight aria-hidden="true" /></a>
      </article>)}
    </div>
    <p style={{ color: 'var(--muted-foreground)', marginTop: 20, fontSize: 13 }}>Historical milestone: Symfony Top 100 all-time code contributor (#82, November 2026, CV snapshot).</p>
    <a className="underlined-link" href="https://github.com/malekkadri">View GitHub profile <ArrowUpRight aria-hidden="true" /></a>
  </section>
}
