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

interface CachedPayload {
  ts: number
  repos: Record<string, GitHubRepoMeta>
  count: number
}

function readCachedGitHub(): CachedPayload | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedPayload
    if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.repos) {
      return parsed
    }
  } catch {
    // Ignore storage access errors
  }
  return null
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
  const [state, setState] = useState<{
    repoMap: Record<string, GitHubRepoMeta>
    publicCount: number
    fromCache: boolean
  }>(() => {
    const cached = readCachedGitHub()
    if (cached) {
      return { repoMap: cached.repos, publicCount: cached.count, fromCache: true }
    }
    return { repoMap: FALLBACK_REPOS, publicCount: 12, fromCache: false }
  })

  useEffect(() => {
    if (state.fromCache) return undefined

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
        setState({ repoMap: nextMap, publicCount: data.length, fromCache: true })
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
        // Keep static fallbacks on rate-limit/offline
      })

    return () => {
      cancelled = true
    }
  }, [state.fromCache])

  return { repoMap: state.repoMap, publicCount: state.publicCount }
}
