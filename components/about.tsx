import Image from 'next/image'

const specialties = ['Full Stack Development', 'Backend Architecture', 'Cloud & DevOps']
export function About() {
  return <section id="about" className="section section-border shell about-section">
    <div className="about-heading reveal"><p className="eyebrow"><span>02</span>About / Approach</p><h2>Engineering systems,<br /><span>not just interfaces.</span></h2></div>
    <div className="about-editorial reveal">
      <div className="about-image"><Image src="/images/malek-kadri.jpg" alt="Malek Kadri, computer engineer based in Tunis" fill sizes="(max-width: 767px) 100vw, 33vw" /></div>
      <div className="about-copy"><p className="lead">I’m Malek, a product-oriented computer engineer based in Tunis. My work sits at the intersection of business needs and robust software.</p><p>From offline-first catalogs and CRM platforms to Magento stores, REST contracts, and CI/CD pipelines, I care about the full system — clarity in the interface, stability in the backend, and an outcome that helps a team move forward.</p><dl className="about-facts"><div><dt>Based in</dt><dd>Tunis, Tunisia</dd></div><div><dt>Education</dt><dd>Computer Engineer</dd></div>{specialties.map((item) => <div key={item}><dt>Focus</dt><dd>{item}</dd></div>)}</dl></div>
    </div>
  </section>
}
