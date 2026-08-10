export type Experience = {
  company: string; slug: string; role: string; period: string; summary: string
  responsibilities: string[]; technologies: string[]; projects?: string[]
}

export const experience: Experience[] = [
  { company: 'AXELITES', slug: 'axelites', role: 'Full Stack Developer', period: 'Feb. 2026 — Present', summary: 'Full-stack engineering across the Menzzo ERP, commerce, customer service, mobile, AI, and delivery ecosystem.', projects: ['Menzzo ecosystem', 'Offline-first catalog', 'AI chatbot quality'], responsibilities: [
    'Develop an offline-first catalog with local persistence and automatic synchronization when connectivity returns.',
    'Contribute across Symfony ERP, Logidav workflows, Magento commerce, SAV applications, WordPress B2B stores, and a Laravel/Next.js AI chatbot.',
    'Design and harden secure REST contracts for authentication, customers, orders, payments, delivery, and SAV, including validation and authorization.',
    'Create PHPUnit feature tests and stable API response contracts, plus Vitest and Promptfoo AI evaluation and regression coverage.',
    'Build Jenkins quality pipelines and Makefiles covering linting, static/type checks, architecture validation, tests, and dependency/security auditing.',
    'Support production monitoring, scheduled automation, HTTP 500 reporting, customer emails, Magento WhatsApp workflows, Expo Go functionality, and ERP/e-commerce incident resolution.',
  ], technologies: ['Symfony', 'Magento 2', 'WordPress', 'Laravel', 'Next.js', 'Expo Go', 'PHP', 'JavaScript', 'TypeScript', 'PHPUnit', 'Vitest', 'Promptfoo', 'Jenkins', 'Make', 'Docker'] },
  { company: 'KADI Group', slug: 'kadi-group', role: 'Computer Engineer', period: 'Feb. 2025 — Feb. 2026', summary: 'Development and maintenance of connected CRM, booking, field-service, and business platforms.', projects: ['Eco-Call', 'MyVillarise', 'Aisla-Nova', 'AuditVision', 'FranceExpertIsolation'], responsibilities: [
    'Develop and maintain business platforms spanning CRM, booking, customer, accommodation, invoicing, and operational administration workflows.',
    'Build MyVillarise booking and availability workflows with Airbnb and Booking.com synchronization through REST APIs and webhooks.',
    'Contribute to OutSystems technician management, assignment, and intervention tracking workflows.',
    'Configure Docker, NGINX, SSL, and CI/CD environments for dependable application delivery.',
    'Improve backend and database performance, application security, and production stability.',
  ], technologies: ['C#', '.NET', 'ASP.NET Core', 'Java', 'Spring Boot', 'Laravel', 'PHP', 'Next.js', 'JavaScript', 'TypeScript', 'REST APIs', 'Webhooks', 'MySQL', 'SQL Server', 'Docker', 'NGINX', 'SSL', 'Git', 'CI/CD', 'OutSystems'] },
  { company: 'Keytchens', slug: 'keytchens', role: 'Computer Engineer', period: 'Nov. 2024 — Feb. 2025', summary: 'Maintenance and reliability work for a distributed virtual-kitchen platform.', responsibilities: [
    'Maintain ordering, inventory, and booking workflows across React, Symfony, NestJS, and .NET services.',
    'Work with Redis caching and RabbitMQ messaging across the application architecture.',
    'Improve application responsiveness and reliability across MySQL and MongoDB-backed services.',
  ], technologies: ['React', 'Symfony', 'NestJS', 'C#', '.NET', 'Redis', 'RabbitMQ', 'MongoDB', 'MySQL'] },
  { company: 'KianTec', slug: 'kiantec', role: 'Full Stack Developer Intern', period: 'Feb. 2024 — Sept. 2024', summary: 'A cross-platform interface builder with real-time persistence and locally powered UI suggestions.', responsibilities: [
    'Develop a Flutter interface builder, Spring Boot backend, and Angular administration interface.',
    'Implement real-time saving and Ollama-powered interface suggestions.',
    'Package and run services with Docker and Kubernetes using PostgreSQL persistence.',
  ], technologies: ['Angular', 'Spring Boot', 'Flutter', 'Docker', 'Kubernetes', 'PostgreSQL', 'Ollama'] },
  { company: 'M.A.C.S My Business Creation', slug: 'macs', role: 'Full Stack Developer Intern', period: 'June 2023 — Aug. 2023', summary: 'Automation and back-office tooling for legal-document and customer workflows.', responsibilities: [
    'Automate legal-document PDF generation with Symfony services.',
    'Build a React and Material UI administration interface with reusable back-office screens.',
    'Develop workflow components for customer and document administration.',
  ], technologies: ['Symfony', 'React', 'PHP', 'JavaScript', 'Material UI'] },
  { company: 'Oxton Digital', slug: 'oxton-digital', role: 'Web Developer Intern', period: 'June 2022 — Sept. 2022', summary: 'Real-time operational monitoring and communications integration for an SMS platform.', responsibilities: [
    'Maintain an SMS platform and its operational workflows.',
    'Build a real-time Angular dashboard for live monitoring.',
    'Integrate Twilio services with .NET and MySQL application components.',
  ], technologies: ['.NET', 'C#', 'Angular', 'TypeScript', 'Twilio', 'MySQL'] },
]
