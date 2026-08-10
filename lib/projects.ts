export type Project = {
  slug: string
  name: string
  url: string
  category: string
  year: string
  description: string
  role: string
  stack: string[]
  challenge: string
  solution: string
  outcome: string
  image?: string
  imageAlt: string
  featured?: boolean
  color?: string
}

export const projects: Project[] = [
  { slug: 'menzzo', name: 'Menzzo', url: 'https://menzzo.fr', category: 'E-commerce', year: '2026', description: 'A commerce ecosystem spanning Magento, ERP workflows, delivery operations, and customer service.', role: 'Full-stack development, API hardening, CI/CD, and production maintenance.', stack: ['Magento 2', 'Symfony', 'PHP', 'Jenkins'], challenge: 'Keep a customer-facing commerce experience aligned with the operational systems that fulfil every order.', solution: 'Connect and maintain the storefront, ERP workflows, delivery operations, APIs, and quality pipeline as one dependable ecosystem.', outcome: 'Connected the customer journey to the operational systems behind it.', imageAlt: 'Menzzo commerce platform project presentation', featured: true, color: '#9ad9c3' },
  { slug: 'ameubleo', name: 'Ameubleo', url: 'https://ameubleo.com', category: 'E-commerce', year: '2026', description: 'A focused digital storefront for furniture discovery and conversion.', role: 'E-commerce engineering and integration work within the Menzzo ecosystem.', stack: ['Magento', 'JavaScript', 'REST APIs', 'Docker'], challenge: 'Create a focused furniture storefront while keeping commerce operations and integrations consistent.', solution: 'Develop and integrate the storefront within the wider Menzzo commerce ecosystem.', outcome: 'A performant storefront layer designed to stay aligned with commerce operations.', imageAlt: 'Ameubleo furniture storefront project presentation', featured: true, color: '#b8d4c9' },
  { slug: 'tracking-menzzo', name: 'Menzzo Tracking', url: 'https://tracking.menzzo.com', category: 'Operations', year: '2026', description: 'A parcel and delivery tracking surface that keeps logistics visible after checkout.', role: 'Business workflow integration, reliability, and customer communication.', stack: ['Symfony', 'APIs', 'Logistics', 'PHP'], challenge: 'Make delivery progress understandable to customers after the purchase leaves the storefront.', solution: 'Surface parcel status through a dedicated tracking experience connected to logistics workflows.', outcome: 'Made post-purchase delivery status easier to follow and support.', imageAlt: 'Menzzo parcel tracking project presentation', color: '#80bda8' },
  { slug: 'florence-danse', name: 'Florence Danse', url: 'https://florencedanse.com', category: 'Web platform', year: '2025', description: 'A cultural and community website for a dance organization.', role: 'Platform maintenance and web development.', stack: ['WordPress', 'PHP', 'JavaScript'], challenge: 'Organize classes, events, and community information in one clear digital destination.', solution: 'Maintain and develop a straightforward cultural website around the organization’s day-to-day content.', outcome: 'A clearer digital home for classes, events, and the dance community.', imageAlt: 'Florence Danse cultural website project presentation', color: '#bea9c5' },
  { slug: 'eco-call', name: 'Eco-Call', url: 'https://eco-call.fr', category: 'Business platform', year: '2025', description: 'A service platform built around lead handling, operational follow-up, and customer workflows.', role: 'Full-stack engineering across web modules and business logic.', stack: ['Laravel', 'Next.js', 'MySQL', 'REST APIs'], challenge: 'Translate lead handling and operational follow-up into software that teams can maintain and use.', solution: 'Build connected web modules and business logic around the service workflow.', outcome: 'Turned business processes into maintainable, connected software.', imageAlt: 'Eco-Call business platform project presentation', featured: true, color: '#9ad9c3' },
  { slug: 'france-expert-isolation', name: 'France Expert Isolation', url: 'https://franceexpertisolation.fr', category: 'Field operations', year: '2025', description: 'A public website connected to technician assignment and intervention tracking workflows.', role: 'OutSystems development, integrations, and operational tooling.', stack: ['OutSystems', '.NET', 'SQL Server', 'Docker'], challenge: 'Connect public customer demand with technician assignment and field intervention follow-up.', solution: 'Develop integrations and operational tools around the public-facing service experience.', outcome: 'Linked customer-facing demand to the teams delivering the work.', imageAlt: 'France Expert Isolation field operations project presentation', color: '#d2c49f' },
  { slug: 'myvillarise', name: 'MyVillarise', url: 'https://myvillarise.com', category: 'CRM / Hospitality', year: '2025', description: 'A CRM for bookings, accommodations, availability calendars, invoicing, and administration.', role: 'Product engineering and booking synchronization with external platforms.', stack: ['Laravel', 'Spring Boot', 'Webhooks', 'MySQL'], challenge: 'Coordinate bookings, accommodation availability, invoicing, and administration across external channels.', solution: 'Engineer a hospitality CRM with webhook-based synchronization for Airbnb, Booking.com, and the website.', outcome: 'Reduced manual operations by synchronizing Airbnb, Booking.com, and the website.', imageAlt: 'MyVillarise hospitality CRM project presentation', featured: true, color: '#8db6c1' },
  { slug: 'aisla-nova', name: 'Aisla-Nova', url: 'https://aisla-nova.com', category: 'Business platform', year: '2025', description: 'A business platform from the KADI Group portfolio of connected web applications.', role: 'Backend/frontend modules, environment stabilization, and performance.', stack: ['Next.js', 'Java', 'REST APIs', 'NGINX'], challenge: 'Stabilize a connected business application while preserving room for new workflows and integrations.', solution: 'Work across frontend and backend modules, environments, APIs, and delivery infrastructure.', outcome: 'A reliable foundation for business workflows and future integrations.', imageAlt: 'Aisla-Nova business platform project presentation', color: '#aaa8cd' },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export const featuredProjects = projects.slice(0, 6)
export const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]
