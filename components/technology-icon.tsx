import type { LucideIcon } from 'lucide-react'
import { Bot, Box, Braces, Cable, Cloud, Code2, Container, Database, FileCode2, GitBranch, Globe2, Layers3, LockKeyhole, MessageSquare, Network, Package, PanelsTopLeft, RefreshCw, Server, ShieldCheck, Smartphone, TestTube2, Webhook, Workflow } from 'lucide-react'

// Brand artwork: Devicon (MIT), stored locally under public/images/technologies.
const brandIcons: Record<string, string> = {
  "PHP": "php",
  "PHP 8.4": "php",
  "Symfony": "symfony",
  "Laravel": "laravel",
  "Laravel 13": "laravel",
  "Java": "java",
  "Spring Boot": "spring",
  "Node.js": "nodejs",
  "NestJS": "nestjs",
  "MySQL": "mysql",
  "PostgreSQL": "postgresql",
  "PostgreSQL RLS": "postgresql",
  "SQL Server": "microsoftsqlserver",
  "MongoDB": "mongodb",
  "Supabase": "supabase",
  "Redis": "redis",
  "RabbitMQ": "rabbitmq",
  "Jenkins": "jenkins",
  "Docker": "docker",
  "Kubernetes": "kubernetes",
  "Git": "git",
  "GitHub": "github",
  "LinkedIn": "linkedin",
  "Gmail": "gmail",
  "NGINX": "nginx",
  "Vitest": "vitest",
  "Playwright": "playwright",
  "TypeScript": "typescript",
  "JavaScript": "javascript",
  "Next.js": "nextjs",
  "React": "react",
  "Angular": "angular",
  "Vue 3": "vuejs",
  "Vue.js": "vuejs",
  "Inertia": "inertiajs",
  "Flutter": "flutter",
  "Magento 2": "magento",
  "Magento": "magento",
  "WordPress": "wordpress",
  "WooCommerce": "woocommerce"
}

const iconMap: Record<string, LucideIcon> = {
  'REST APIs': Braces, Webhooks: Webhook, 'CI/CD': GitBranch, SSL: LockKeyhole,
  'Real-time synchronization': RefreshCw, Agile: Workflow, UML: Network,
  GitHub: GitBranch, GitLab: GitBranch, Twilio: MessageSquare, GraphQL: Network,
  Docker: Container, Kubernetes: Cloud, Jenkins: Workflow, NGINX: Server,
  MySQL: Database, PostgreSQL: Database, MongoDB: Database, Redis: Database, RabbitMQ: MessageSquare,
  Flutter: Smartphone, 'Expo Go': Smartphone, Magento: Package, 'Magento 2': Package, WordPress: Globe2,
  React: PanelsTopLeft, Angular: PanelsTopLeft, 'Vue.js': PanelsTopLeft, 'Next.js': PanelsTopLeft, 'Material UI': PanelsTopLeft,
  Symfony: Layers3, Laravel: Layers3, 'Spring Boot': Layers3, NestJS: Layers3, Express: Server, 'Node.js': Server, '.NET': Layers3, OutSystems: Layers3,
  PHPUnit: TestTube2, Vitest: TestTube2, PHPStan: ShieldCheck, Promptfoo: Bot, Ollama: Bot,
  Java: Code2, PHP: FileCode2, Python: FileCode2, C: Code2, 'C#': Code2, JavaScript: FileCode2, TypeScript: FileCode2,
  HTML: Code2, CSS: Code2, Make: Workflow, Bitbucket: GitBranch, Jira: Workflow, ClickUp: Workflow,
}

export function TechnologyIcon({ name, className }: { name: string; className?: string }) {
  const brand = brandIcons[name]
  if (brand) return <svg className={`technology-brand-icon ${className ?? ''} `} viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect x="1" y="1" width="38" height="38" rx="8" fill="#f1f5f3" stroke="none" /><image href={'/images/technologies/' + brand + '.svg'} x="3" y="3" width="34" height="34" preserveAspectRatio="xMidYMid meet" /></svg>
  const Icon = iconMap[name] ?? (name.includes('SQL') ? Database : name.includes('API') ? Cable : Box)
  return <Icon className={className} aria-hidden="true" />
}
