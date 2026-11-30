import Image from 'next/image'

export function OrganizationLogo({ src, className = '' }: { src: string; className?: string }) {
  return <div className={'organization-logo ' + className} aria-hidden="true">
    <Image src={src} alt="" fill unoptimized sizes="(max-width: 767px) 64px, 100px" />
  </div>
}
