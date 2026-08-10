import type { LucideIcon } from 'lucide-react'
import { Bot, Box, Braces, Cable, Cloud, Code2, Container, Database, FileCode2, GitBranch, Globe2, Layers3, LockKeyhole, MessageSquare, Network, Package, PanelsTopLeft, RefreshCw, Server, ShieldCheck, Smartphone, TestTube2, Webhook, Workflow } from 'lucide-react'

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
  const Icon = iconMap[name] ?? (name.includes('SQL') ? Database : name.includes('API') ? Cable : Box)
  return <Icon className={className} aria-hidden="true" />
}
