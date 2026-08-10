export type TechnologyGroup = { name: string; description: string; technologies: string[] }

export const technologyGroups: TechnologyGroup[] = [
  { name: 'Languages', description: 'Core languages used across application layers.', technologies: ['Java', 'PHP', 'Python', 'C', 'C#', 'JavaScript', 'TypeScript'] },
  { name: 'Frontend', description: 'Interfaces, commerce surfaces, and administration tools.', technologies: ['Angular', 'React', 'Vue.js', 'Next.js', 'Magento', 'WordPress', 'Material UI', 'HTML', 'CSS'] },
  { name: 'Backend', description: 'Business logic, APIs, services, and enterprise workflows.', technologies: ['Symfony', 'Laravel', 'Spring Boot', 'NestJS', 'Express', 'Node.js', '.NET', 'OutSystems'] },
  { name: 'Mobile', description: 'Cross-platform mobile and offline-first experiences.', technologies: ['Expo Go', 'Flutter'] },
  { name: 'Data', description: 'Transactional data, documents, caches, messaging, and queries.', technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'GraphQL'] },
  { name: 'API & Integrations', description: 'Contracts and synchronization between systems.', technologies: ['REST APIs', 'Webhooks', 'Twilio', 'Real-time synchronization'] },
  { name: 'Quality / AI', description: 'Testing, static analysis, and AI behavior evaluation.', technologies: ['PHPUnit', 'Vitest', 'Promptfoo', 'PHPStan', 'Ollama'] },
  { name: 'DevOps', description: 'Delivery automation and production infrastructure.', technologies: ['Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'NGINX', 'SSL'] },
  { name: 'Tools', description: 'Collaboration, source control, and technical design.', technologies: ['GitHub', 'GitLab', 'Bitbucket', 'Jira', 'ClickUp', 'UML', 'Agile'] },
]

export const marqueeTechnologies = ['React', 'Next.js', 'Symfony', 'Laravel', 'Java', 'Spring Boot', 'Magento', 'Docker', 'Kubernetes', 'PostgreSQL', 'Jenkins']
