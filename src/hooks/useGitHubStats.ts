import { useState, useEffect } from 'react'

export interface GitHubRepoMeta {
  name: string
  language: string | null
  stars: number
  forks: number
  pushedAt: string
  htmlUrl: string
}

const CACHE_KEY = 'fayid-gh-repos-v1'
const CACHE_TTL_MS = 15 * 60 * 1000

const FALLBACK_REPOS: Record<string, GitHubRepoMeta> = {
  'AeroGuard-WIDS': {
    name: 'AeroGuard-WIDS',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushedAt: '2026-08-29',
    htmlUrl: 'https://github.com/thefayid/AeroGuard-WIDS',
  },
  PhoenixSec: {
    name: 'PhoenixSec',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushedAt: '2026-08-23',
    htmlUrl: 'https://github.com/thefayid/PhoenixSec',
  },
  'Net-Deceive': {
    name: 'Net-Deceive',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushedAt: '2026-08-04',
    htmlUrl: 'https://github.com/thefayid/Net-Deceive',
  },
  'NEO-Autonomous-Computer-Operator-Voice-AI': {
    name: 'NEO-Autonomous-Computer-Operator-Voice-AI',
    language: 'Python',
    stars: 1,
    forks: 0,
    pushedAt: '2026-11-16',
    htmlUrl: 'https://github.com/thefayid/NEO-Autonomous-Computer-Operator-Voice-AI',
  },
  'PantherPOS-Releases': {
    name: 'PantherPOS-Releases',
    language: null,
    stars: 0,
    forks: 0,
    pushedAt: '2026-02-21',
    htmlUrl: 'https://github.com/thefayid/PantherPOS-Releases',
  },
  'Fayid-Writeups-': {
    name: 'Fayid-Writeups-',
    language: null,
    stars: 0,
    forks: 0,
    pushedAt: '2026-07-22',
    htmlUrl: 'https://github.com/thefayid/Fayid-Writeups-',
  },
}

export function formatShortDate(isoDate: string): string {
  const parts = isoDate.slice(0, 10).split('-')
  if (parts.length !== 3) return isoDate
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthIdx = parseInt(parts[1]!, 10) - 1
  return `${months[monthIdx] || parts[1]} ${parts[0]}`
}

export function getRepoNameFromUrl(url?: string): string | null {
  if (!url) return null
  const match = url.match(/github\.com\/thefayid\/([^/#?]+)/i)
  return match?.[1] || null
}

export function useGitHubStats() {
  const [repoMap, setRepoMap] = useState<Record<string, GitHubRepoMeta>>(FALLBACK_REPOS)
  const [publicCount, setPublicCount] = useState<number>(12)

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached) as {
          ts: number
          repos: Record<string, GitHubRepoMeta>
          count: number
        }
        if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.repos) {
          setRepoMap(parsed.repos)
          setPublicCount(parsed.count)
          return
        }
      }
    } catch {
      // Ignore storage access errors
    }

    let cancelled = false

    fetch('https://api.github.com/users/thefayid/repos?per_page=30&sort=pushed')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data) || cancelled) return
        const nextMap: Record<string, GitHubRepoMeta> = { ...FALLBACK_REPOS }
        for (const r of data) {
          if (r && typeof r.name === 'string') {
            nextMap[r.name] = {
              name: r.name,
              language: r.language || null,
              stars: Number(r.stargazers_count) || 0,
              forks: Number(r.forks_count) || 0,
              pushedAt: typeof r.pushed_at === 'string' ? r.pushed_at.slice(0, 10) : '2026-01-01',
              htmlUrl: r.html_url || `https://github.com/thefayid/${r.name}`,
            }
          }
        }
        setRepoMap(nextMap)
        setPublicCount(data.length)
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ts: Date.now(), repos: nextMap, count: data.length })
          )
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Silently keep static fallbacks on rate-limit/offline
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { repoMap, publicCount }
}
