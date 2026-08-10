import type { ReactNode } from 'react'

export function PageHero({ index, label, title, intro, aside }: { index: string; label: string; title: ReactNode; intro: string; aside?: ReactNode }) {
  return <header className="page-hero shell">
    <p className="eyebrow"><span>{index}</span>{label}</p>
    <div className="page-hero-grid"><h1>{title}</h1><div><p>{intro}</p>{aside}</div></div>
  </header>
}
