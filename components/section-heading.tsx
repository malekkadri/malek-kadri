export function SectionHeading({ index, label, title, note }: { index: string; label: string; title: string; note?: string }) {
  return <div className="section-heading reveal"><div><p className="eyebrow"><span>{index}</span>{label}</p><h2>{title}</h2></div>{note && <p className="section-note">{note}</p>}</div>
}
