export type TechnologyGroup = { name: string; description: string; technologies: string[] }

export const technologyGroups: TechnologyGroup[] = [
  {
    "name": "Backend & frameworks",
    "description": "Business logic, services and API development.",
    "technologies": [
      "PHP",
      "Symfony",
      "Laravel",
      "Java",
      "Spring Boot",
      "Node.js",
      "NestJS",
      "REST APIs"
    ]
  },
  {
    "name": "Architecture & integration",
    "description": "Secure, consistent and asynchronous application workflows.",
    "technologies": [
      "Webhooks",
      "API contracts",
      "Authentication / authorization",
      "Background jobs",
      "Queues",
      "Caching",
      "Data synchronization",
      "PostgreSQL RLS",
      "Transactional outbox"
    ]
  },
  {
    "name": "Databases & messaging",
    "description": "Transactional data, search, caching and message processing.",
    "technologies": [
      "MySQL",
      "PostgreSQL",
      "SQL Server",
      "MongoDB",
      "Supabase",
      "Redis",
      "RabbitMQ",
      "Typesense"
    ]
  },
  {
    "name": "Testing & DevOps",
    "description": "Quality gates, automation and production reliability.",
    "technologies": [
      "PHPUnit",
      "PHPStan",
      "Jenkins",
      "Make",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Git",
      "NGINX",
      "Vitest",
      "Pint",
      "Playwright"
    ]
  },
  {
    "name": "Frontend & platforms",
    "description": "Interfaces and platforms used in business applications.",
    "technologies": [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Angular",
      "Vue 3",
      "Inertia",
      "Flutter",
      "Magento 2",
      "WordPress",
      "WooCommerce"
    ]
  }
]

export const marqueeTechnologies = ['PHP', 'Symfony', 'Laravel', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Spring Boot', 'Docker', 'Kubernetes', 'PHPUnit', 'PHPStan', 'Jenkins']
