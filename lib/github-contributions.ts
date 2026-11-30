import 'server-only'

const username = 'malekkadri'
const scopes = [
  { key: 'symfony', qualifier: 'repo:symfony/symfony', label: 'Symfony', detail: 'Core framework', fallback: 42 },
  { key: 'laravel', qualifier: 'org:laravel', label: 'Laravel', detail: 'Public Laravel organization repositories', fallback: 2 },
  { key: 'php', qualifier: 'repo:php/doc-en', label: 'PHP', detail: 'English documentation', fallback: 7 },
] as const

export type Contribution = {
  key: string
  label: string
  detail: string
  count: number
  live: boolean
  searchUrl: string
  recent: { title: string; url: string } | null
}

export async function getContributions(): Promise<Contribution[]> {
  return Promise.all(scopes.map(async (scope) => {
    const query = 'author:' + username + ' is:pr is:merged ' + scope.qualifier
    const searchUrl = 'https://github.com/search?type=pullrequests&q=' + encodeURIComponent(query)
    const fallback: Contribution = { key: scope.key, label: scope.label, detail: scope.detail, count: scope.fallback, live: false, searchUrl, recent: null }
    try {
      const params = new URLSearchParams({ q: query, sort: 'updated', order: 'desc', per_page: '1' })
      const response = await fetch('https://api.github.com/search/issues?' + params, {
        headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(process.env.GITHUB_TOKEN ? { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN } : {}) },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      })
      if (!response.ok) return fallback
      const data: unknown = await response.json()
      if (!data || typeof data !== 'object') return fallback
      const result = data as { total_count?: unknown; incomplete_results?: unknown; items?: { title?: unknown; html_url?: unknown }[] }
      if (result.incomplete_results !== false || typeof result.total_count !== 'number' || !Number.isSafeInteger(result.total_count) || result.total_count < 0) return fallback
      const item = Array.isArray(result.items) ? result.items[0] : undefined
      const recent = item && typeof item.title === 'string' && typeof item.html_url === 'string' && /^https:\/\/github\.com\/(symfony|laravel|php)\/[\w.-]+\/pull\/\d+$/.test(item.html_url) ? { title: item.title, url: item.html_url } : null
      return { ...fallback, count: result.total_count, live: true, recent }
    } catch {
      return fallback
    }
  }))
}
