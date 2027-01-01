export type TrackKey = 'networking' | 'soc'

export interface TrackImage {
  src: string
  caption?: string
}

export interface TrackItem {
  id: string
  track: TrackKey
  folderId: string
  title: string
  summary: string
  tags: string[]
  date?: string
  images?: TrackImage[]
  content: string
  externalUrl?: string
  filePath?: string
}

export interface TrackFolder {
  id: string
  track: TrackKey
  name: string
  description: string
  uploadPath: string
}

export interface TrackColumnMeta {
  key: TrackKey
  index: string
  title: string
  subtitle: string
  folders: TrackFolder[]
}

export const trackColumns: readonly TrackColumnMeta[] = [
  {
    key: 'networking',
    index: 'TRACK 01',
    title: 'Networking',
    subtitle: 'Packet Tracer topologies, protocol exercises, and small networking utilities.',
    folders: [
      {
        id: 'topologies',
        track: 'networking',
        name: 'Topologies & Packet Tracer',
        description: 'VLANs, OSPF/RIP routing, NAT, and multi-subnet lab setups',
        uploadPath: 'src/content/tracks/networking/topologies/',
      },
      {
        id: 'mini-projects',
        track: 'networking',
        name: 'Networking Mini Projects',
        description: 'Small packet tools, ARP/DNS utilities, and traffic analyzers',
        uploadPath: 'src/content/tracks/networking/mini-projects/',
      },
      {
        id: 'learning-notes',
        track: 'networking',
        name: 'Learning Notes & Cheat Sheets',
        description: 'Subnetting practice, TCP/IP state breakdowns, and protocol notes',
        uploadPath: 'src/content/tracks/networking/learning-notes/',
      },
    ],
  },
  {
    key: 'soc',
    index: 'TRACK 02',
    title: 'SOC Operations',
    subtitle: 'SIEM investigations, triage playbooks, detection logic, and Blue Team notes.',
    folders: [
      {
        id: 'siem-dashboards',
        track: 'soc',
        name: 'SIEM & Log Analysis',
        description: 'ELK, Security Onion, and Wazuh log queries & alert investigations',
        uploadPath: 'src/content/tracks/soc/siem-dashboards/',
      },
      {
        id: 'playbooks',
        track: 'soc',
        name: 'Triage & Incident Playbooks',
        description: 'Alert handling steps, MITRE ATT&CK mappings, and IOC checks',
        uploadPath: 'src/content/tracks/soc/playbooks/',
      },
      {
        id: 'learning-notes',
        track: 'soc',
        name: 'SOC Learning Notes',
        description: 'Windows Event IDs, Linux auth logs, and detection fundamentals',
        uploadPath: 'src/content/tracks/soc/learning-notes/',
      },
    ],
  },
] as const

/**
 * Optional manual items: add entries here OR drop `.md` files directly into
 * `src/content/tracks/<track>/<folder>/*.md` and push to GitHub.
 */
const manualTrackItems: TrackItem[] = []

const rawMarkdownFiles = import.meta.glob<string>('/src/content/tracks/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function formatFilenameTitle(filename: string): string {
  return filename
    .replace(/\.md$/i, '')
    .replace(/^\d+[-_\s]*/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

function parseMarkdownTrackItem(path: string, raw: string): TrackItem | null {
  const match = path.match(/\/src\/content\/tracks\/(networking|soc)\/([^/]+)\/([^/]+)\.md$/i)
  if (!match) return null

  const track = match[1]?.toLowerCase() as TrackKey | undefined
  const folderId = match[2]?.toLowerCase()
  const filename = match[3]
  if (!track || !folderId || !filename) return null

  const normalized = raw.replace(/\r\n/g, '\n').trim()
  const lines = normalized.split('\n')

  let title = formatFilenameTitle(filename)
  let tags: string[] = []
  let date: string | undefined
  let externalUrl: string | undefined
  let images: TrackImage[] = []

  const bodyLines: string[] = []

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? ''
    const trimmed = line.trim()

    if (i === 0 && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim() || title
      continue
    }

    const metaComment = trimmed.match(/^<!--\s*(tags|date|url|images)\s*:\s*(.+?)\s*-->$/i)
    if (metaComment) {
      const key = metaComment[1]?.toLowerCase()
      const value = metaComment[2]?.trim()
      if (key === 'tags' && value) {
        tags = value.split(',').map((t) => t.trim()).filter(Boolean)
      } else if (key === 'date' && value) {
        date = value
      } else if (key === 'url' && value) {
        externalUrl = value
      } else if (key === 'images' && value) {
        images = value
          .split(',')
          .map((entry) => {
            const [rawSrc, rawCaption] = entry.split('|').map((s) => s.trim())
            if (!rawSrc) return null
            const img: TrackImage = { src: rawSrc }
            if (rawCaption) img.caption = rawCaption
            return img
          })
          .filter((img): img is TrackImage => img !== null)
      }
      continue
    }

    bodyLines.push(line)
  }

  const content = bodyLines.join('\n').trim()
  const summaryLine =
    bodyLines.find((l) => {
      const t = l.trim()
      return t.length > 0 && !t.startsWith('#') && !t.startsWith('```') && !t.startsWith('<!--')
    }) || 'Click to open full writeup and technical notes.'

  const cleanSummary = summaryLine
    .replace(/^[-*]\s+/, '')
    .replace(/[`*_#]/g, '')
    .trim()
    .slice(0, 140)

  const item: TrackItem = {
    id: `${track}-${folderId}-${filename}`,
    track,
    folderId,
    title,
    summary: cleanSummary,
    tags,
    content: content || normalized,
    filePath: path.replace(/^\//, ''),
  }

  if (date) item.date = date
  if (externalUrl) item.externalUrl = externalUrl
  if (images.length > 0) item.images = images

  return item
}

export function getAllTrackItems(): TrackItem[] {
  const autoItems = Object.entries(rawMarkdownFiles)
    .map(([path, raw]) => parseMarkdownTrackItem(path, raw))
    .filter((item): item is TrackItem => item !== null)

  return [...manualTrackItems, ...autoItems]
}
