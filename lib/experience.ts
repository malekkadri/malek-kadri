export type Experience = { company: string; slug: string; role: string; period: string; summary: string; responsibilities: string[]; technologies: string[]; projects?: string[]; logo?: string }

export const experience: Experience[] = [
  {
    "company": "AuditVision",
    "slug": "auditvision",
    "role": "Software Engineer (Freelance)",
    "period": "Nov. 2026 — Present",
    "summary": "Architecting Prisme CRM, a modular, multi-tenant business platform for B2B customer management, sales pipelines, projects, studies and invoicing.",
    "projects": [
      "Prisme CRM"
    ],
    "responsibilities": [
      "Architect Prisme CRM with Laravel 13, PHP 8.4, PostgreSQL, Vue 3, Inertia and TypeScript.",
      "Enforce tenant isolation with PostgreSQL Row-Level Security, role- and field-level permissions, MFA-protected administration and scoped APIs, search, exports and private documents.",
      "Build transactional outbox automation, Redis workers, scheduled jobs, approvals and versioned form and workflow builders; add PDF reports with QR and SHA-256 verification.",
      "Establish quality gates for PHPUnit on PostgreSQL/SQLite, PHPStan, Pint, TypeScript and Playwright; validate Docker services and backup/restore checks."
    ],
    "technologies": [
      "Laravel 13",
      "PHP 8.4",
      "PostgreSQL",
      "Vue 3",
      "Inertia",
      "TypeScript",
      "Redis",
      "PHPUnit",
      "PHPStan",
      "Pint",
      "Playwright",
      "Docker"
    ]
  },
  {
    "company": "AXELITES",
    "slug": "axelites",
    "logo": "/images/axelites.jpg",
    "role": "Software Engineer (Full-time)",
    "period": "Feb. 2026 — Oct. 2026",
    "summary": "Backend engineering for Symfony/Logidav ERP, Magento 2 Menzzo integrations and Laravel services across commerce and after-sales workflows.",
    "projects": [
      "Menzzo",
      "Ameubleo"
    ],
    "responsibilities": [
      "Maintained Symfony/Logidav ERP, Magento 2 Menzzo integrations and Laravel services for orders, products, delivery and SAV.",
      "Hardened REST APIs across 6 domains with authorization, validation, consistent error contracts and PHPUnit regression tests.",
      "Refactored Laravel integrations with a shared Logidav HTTP client, Form Requests and reusable API contract assertions.",
      "Improved Magento 2–Logidav product, stock and shipping synchronization with keyset pagination, idempotency, retries and resumable jobs.",
      "Built Laravel decision APIs for 4 SAV/customer-service flows with business reason codes and ownership checks.",
      "Built a PostgreSQL cache for 7,420 product questions across 1,855 products with scoped APIs and Typesense invalidation (DEV).",
      "Automated daily HTTP 500 monitoring and scheduled reporting; troubleshot order, delivery and notification incidents.",
      "Maintained Jenkins/Make CI with PHPUnit, PHPStan, TypeScript and Vitest; contributed to multi-tenant Ameubleo/WooCommerce."
    ],
    "technologies": [
      "PHP",
      "Symfony",
      "Laravel",
      "Magento 2",
      "WooCommerce",
      "PostgreSQL",
      "Typesense",
      "PHPUnit",
      "PHPStan",
      "Jenkins",
      "Make",
      "TypeScript",
      "Vitest"
    ]
  },
  {
    "company": "Eco-Call",
    "slug": "eco-call",
    "logo": "/images/experience/eco-call.webp",
    "role": "Software Engineer (Full-time)",
    "period": "Feb. 2025 — Feb. 2026",
    "summary": "Business platforms, CRM and back-office workflows, reservation synchronization and field-service integrations.",
    "projects": [
      "Eco-Call",
      "MyVillaRise",
      "Aisla-Nova",
      "AuditVision",
      "FranceExpertIsolation"
    ],
    "responsibilities": [
      "Developed business platforms integrating REST services with Next.js/Supabase interfaces.",
      "Developed MyVillaRise CRM/back office for properties, clients, reservations, calendars and invoicing with validated business rules.",
      "Automated reservation synchronization across Airbnb, Booking.com and the website using APIs, webhooks and scheduled jobs.",
      "Developed Spring Boot services for technician assignment and intervention tracking; maintained SQL data flows and deployments."
    ],
    "technologies": [
      "Next.js",
      "Supabase",
      "Java",
      "Spring Boot",
      "REST APIs",
      "Webhooks",
      "SQL"
    ]
  },
  {
    "company": "Keytchens",
    "slug": "keytchens",
    "role": "Software Engineer (Full-time)",
    "period": "Nov. 2024 — Feb. 2025",
    "summary": "Backend services for order processing, inventory management and bookings.",
    "responsibilities": [
      "Maintained Symfony and NestJS backend services for three core workflows with MySQL and MongoDB persistence.",
      "Implemented business rules and data access flows; used Redis caching and RabbitMQ for asynchronous integration and resilient processing."
    ],
    "technologies": [
      "Symfony",
      "NestJS",
      "MySQL",
      "MongoDB",
      "Redis",
      "RabbitMQ"
    ]
  },
  {
    "company": "KianTec",
    "slug": "kiantec",
    "role": "Software Engineering Intern (Full-time)",
    "period": "Feb. 2024 — Sept. 2024",
    "summary": "Spring Boot backend for a Flutter interface builder with Angular frontend and PostgreSQL persistence.",
    "responsibilities": [
      "Built Spring Boot services with REST-based configuration updates and PostgreSQL persistence.",
      "Supported integration, testing and delivery workflows with Docker, Kubernetes and Jenkins."
    ],
    "technologies": [
      "Spring Boot",
      "Angular",
      "Flutter",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "Jenkins"
    ]
  },
  {
    "company": "WICO",
    "slug": "wico",
    "logo": "/images/wico.jpg",
    "role": "Full Stack Developer (Part-time)",
    "period": "Oct. 2021 — Jan. 2024",
    "summary": "Part-time backend and web development alongside engineering studies, including document generation and SMS marketing automation.",
    "responsibilities": [
      "Developed Java/Spring Boot and Symfony backend modules integrated with Angular applications.",
      "Built a Symfony document-generation system using business data and reusable templates, plus SMS marketing-management services and automation workflows.",
      "Developed multi-tenant websites, reusable application components and database-backed business logic; diagnosed integration and maintenance issues."
    ],
    "technologies": [
      "Java",
      "Spring Boot",
      "PHP",
      "Symfony",
      "Angular"
    ]
  }
]
