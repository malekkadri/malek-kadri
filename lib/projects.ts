export type Project = {
  slug: string
  name: string
  url: string
  category: string
  year: string
  description: string
  role: string
  stack: string[]
  outcome: string
}

export const projects: Project[] = [
  { slug: 'menzzo', name: 'Menzzo', url: 'https://menzzo.fr', category: 'E-commerce', year: '2026', description: 'A commerce ecosystem spanning Magento, ERP workflows, delivery operations, and customer service.', role: 'Full-stack development, API hardening, CI/CD, and production maintenance.', stack: ['Magento 2', 'Symfony', 'PHP', 'Jenkins'], outcome: 'Connected the customer journey to the operational systems behind it.' },
  { slug: 'ameubleo', name: 'Ameubleo', url: 'https://ameubleo.com', category: 'E-commerce', year: '2026', description: 'A focused digital storefront for furniture discovery and conversion.', role: 'E-commerce engineering and integration work within the Menzzo ecosystem.', stack: ['Magento', 'JavaScript', 'REST APIs', 'Docker'], outcome: 'A performant storefront layer designed to stay aligned with commerce operations.' },
  { slug: 'tracking-menzzo', name: 'Menzzo Tracking', url: 'https://tracking.menzzo.com', category: 'Operations', year: '2026', description: 'A parcel and delivery tracking surface that keeps logistics visible after checkout.', role: 'Business workflow integration, reliability, and customer communication.', stack: ['Symfony', 'APIs', 'Logistics', 'PHP'], outcome: 'Made post-purchase delivery status easier to follow and support.' },
  { slug: 'florence-danse', name: 'Florence Danse', url: 'https://florencedanse.com', category: 'Web platform', year: '2025', description: 'A cultural and community website for a dance organization.', role: 'Platform maintenance and web development.', stack: ['WordPress', 'PHP', 'JavaScript'], outcome: 'A clearer digital home for classes, events, and the dance community.' },
  { slug: 'eco-call', name: 'Eco-Call', url: 'https://eco-call.fr', category: 'Business platform', year: '2025', description: 'A service platform built around lead handling, operational follow-up, and customer workflows.', role: 'Full-stack engineering across web modules and business logic.', stack: ['Laravel', 'Next.js', 'MySQL', 'REST APIs'], outcome: 'Turned business processes into maintainable, connected software.' },
  { slug: 'france-expert-isolation', name: 'France Expert Isolation', url: 'https://franceexpertisolation.fr', category: 'Field operations', year: '2025', description: 'A public website connected to technician assignment and intervention tracking workflows.', role: 'OutSystems development, integrations, and operational tooling.', stack: ['OutSystems', '.NET', 'SQL Server', 'Docker'], outcome: 'Linked customer-facing demand to the teams delivering the work.' },
  { slug: 'myvillarise', name: 'MyVillarise', url: 'https://myvillarise.com', category: 'CRM / Hospitality', year: '2025', description: 'A CRM for bookings, accommodations, availability calendars, invoicing, and administration.', role: 'Product engineering and booking synchronization with external platforms.', stack: ['Laravel', 'Spring Boot', 'Webhooks', 'MySQL'], outcome: 'Reduced manual operations by synchronizing Airbnb, Booking.com, and the website.' },
  { slug: 'aisla-nova', name: 'Aisla-Nova', url: 'https://aisla-nova.com', category: 'Business platform', year: '2025', description: 'A business platform from the KADI Group portfolio of connected web applications.', role: 'Backend/frontend modules, environment stabilization, and performance.', stack: ['Next.js', 'Java', 'REST APIs', 'NGINX'], outcome: 'A reliable foundation for business workflows and future integrations.' },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export const featuredProjects = projects.slice(0, 6)

export const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]
