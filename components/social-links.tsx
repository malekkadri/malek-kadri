import { site } from '@/lib/site'
import { TechnologyIcon } from './technology-icon'

const links = [
  { name: 'GitHub', href: site.github, external: true },
  { name: 'LinkedIn', href: site.linkedin, external: true },
  { name: 'Gmail', href: 'mailto:' + site.email, external: false },
] as const

export function SocialLinks({ className = '' }: { className?: string }) {
  return <div className={'social-brand-links ' + className}>
    {links.map(link => <a key={link.name} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener noreferrer' : undefined} aria-label={link.name === 'Gmail' ? 'Send an email' : link.name}>
      <TechnologyIcon name={link.name} /><span>{link.name}</span>
    </a>)}
  </div>
}
