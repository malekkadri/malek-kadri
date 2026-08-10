import { marqueeTechnologies } from '@/lib/technologies'
import { TechnologyIcon } from './technology-icon'

export function TechnologyMarquee() {
  const items = [...marqueeTechnologies, ...marqueeTechnologies]
  return <section className="technology-marquee" aria-label="Core technologies"><div className="marquee-track">{items.map((item, index) => <span key={`${item}-${index}`} aria-hidden={index >= marqueeTechnologies.length}><TechnologyIcon name={item} />{item}</span>)}</div></section>
}
