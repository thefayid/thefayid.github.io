import { useState, useRef, useEffect, useCallback, useMemo, type KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Terminal as TerminalIcon,
  X,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  Trash2,
  ArrowUpRight,
  Sun,
  Moon,
  CornerDownLeft,
} from 'lucide-react'
import { siteConfig, experiences, activities } from '@data/portfolio'
import { projectsData } from '@data/projects'
import { skillCategories } from '@data/skills'
import { securityLabsData } from '@data/labs'
import { credentialsData } from '@data/credentials'
import { useThemeContext } from '@contexts/ThemeContext'
import { EASE_OUT_EXPO } from '@utils/animations'

interface CommandEntry {
  id: string
  command: string
  timestamp: string
  output: React.ReactNode
  rawText?: string
}

interface CommandAction {
  cmd: string
  label: string
  description: string
  group: 'Simulations' | 'Navigation' | 'Directory'
}

const COMMAND_CATALOG: CommandAction[] = [
  { cmd: 'aeroguard --scan', label: 'AeroGuard WIDS', description: 'Simulated 802.11 rogue AP & deauth detection trace', group: 'Simulations' },
  { cmd: 'netdeceive --mitre', label: 'NetDeceive Log', description: 'Adaptive SSH tarpit & MITRE ATT&CK T1046/T1110 output', group: 'Simulations' },
  { cmd: 'open aeroguard', label: 'AeroGuard Dossier', description: 'Open AeroGuard WIDS/WIPS case study', group: 'Navigation' },
  { cmd: 'open phoenixsec', label: 'PhoenixSec Dossier', description: 'Open DevSecOps pipeline case study', group: 'Navigation' },
  { cmd: 'open netdeceive', label: 'NetDeceive Dossier', description: 'Open adaptive honeypot case study', group: 'Navigation' },
  { cmd: 'goto experience', label: 'Experience', description: 'Jump to SOC & Kerala Police internships', group: 'Navigation' },
  { cmd: 'goto tracks', label: 'Networking & SOC', description: 'Jump to Networking & SOC folder archive', group: 'Navigation' },
  { cmd: 'goto projects', label: 'Projects', description: 'Jump to selected security systems', group: 'Navigation' },
  { cmd: 'goto labs', label: 'Labs & Writeups', description: 'Jump to TryHackMe & HTB writeups', group: 'Navigation' },
  { cmd: 'goto contact', label: 'Contact', description: 'Jump to direct message & email composer', group: 'Navigation' },
  { cmd: 'projects', label: 'Projects Index', description: 'Print flagship repositories & tech stacks', group: 'Directory' },
  { cmd: 'experience', label: 'Experience Index', description: 'Print internships & community activities', group: 'Directory' },
  { cmd: 'skills', label: 'Skills & Tooling', description: 'Print categorized technical capabilities', group: 'Directory' },
  { cmd: 'labs', label: 'Security Labs', description: 'Print completed TryHackMe, HTB & CYLAB modules', group: 'Directory' },
  { cmd: 'certs', label: 'Certifications', description: 'Print verified coursework & certifications', group: 'Directory' },
  { cmd: 'whoami', label: 'Profile Summary', description: 'Print degree, university & contact metadata', group: 'Directory' },
  { cmd: 'cv', label: 'Open Resume PDF', description: 'Launch Rahman_Fayid_PM_CV.pdf in a new tab', group: 'Directory' },
  { cmd: 'theme', label: 'Toggle Theme', description: 'Switch between light and dark appearance', group: 'Directory' },
  { cmd: 'help', label: 'Command Reference', description: 'Display full list of supported commands', group: 'Directory' },
]

const KNOWN_COMMANDS = new Set([
  'help',
  'goto',
  'open',
  'theme',
  'aeroguard',
  'netdeceive',
  'about',
  'projects',
  'skills',
  'experience',
  'labs',
  'certs',
  'credentials',
  'contact',
  'resume',
  'cv',
  'github',
  'linkedin',
  'whoami',
  'ls',
  'clear',
  'exit',
  'quit',
])

export function PortfolioTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [inputVal, setInputVal] = useState('')
  const [historyIndex, setHistoryIndex] = useState<number>(-1)
  const [isBrowsingHistory, setIsBrowsingHistory] = useState(false)
  const [hasNavigatedSuggestions, setHasNavigatedSuggestions] = useState(false)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [entries, setEntries] = useState<CommandEntry[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [selectedSuggestionIdx, setSelectedSuggestionIdx] = useState(0)

  const { theme, toggle } = useThemeContext()
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalBodyRef = useRef<HTMLDivElement>(null)
  const execRef = useRef<(cmd: string) => void>(() => {})

  // Hide dock pill if another modal overlay locked scroll
  const [isModalActive, setIsModalActive] = useState(false)
  useEffect(() => {
    const checkModal = () => {
      setIsModalActive(document.body.style.overflow === 'hidden')
    }
    checkModal()
    const observer = new MutationObserver(checkModal)
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] })
    return () => observer.disconnect()
  }, [])

  const getTimestamp = () => new Date().toTimeString().split(' ')[0] || '12:00:00'

  const scrollToBottom = useCallback(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    scrollToBottom()
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    return () => window.clearTimeout(timer)
  }, [isOpen, entries, scrollToBottom])

  // Global hotkeys (` or Ctrl/Cmd+K) + custom header event
  useEffect(() => {
    const handleGlobalKey = (e: globalThis.KeyboardEvent) => {
      const activeEl = document.activeElement
      const isInput =
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
        return
      }

      if (e.key === '`' && (!isInput || activeEl === inputRef.current)) {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault()
        e.stopImmediatePropagation()
        setIsOpen(false)
      }
    }

    const handleCustomToggle = () => setIsOpen((prev) => !prev)

    window.addEventListener('keydown', handleGlobalKey, true)
    window.addEventListener('toggle-portfolio-terminal', handleCustomToggle)
    return () => {
      window.removeEventListener('keydown', handleGlobalKey, true)
      window.removeEventListener('toggle-portfolio-terminal', handleCustomToggle)
    }
  }, [isOpen])

  // Live filtered command suggestions while typing
  const filteredSuggestions = useMemo(() => {
    if (isBrowsingHistory) return []
    const q = inputVal.trim().toLowerCase()
    if (!q) return []
    return COMMAND_CATALOG.filter(
      (item) =>
        item.cmd.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    )
      .sort((a, b) => {
        const aCmd = a.cmd.toLowerCase()
        const bCmd = b.cmd.toLowerCase()
        const aScore = aCmd.startsWith(q) ? 0 : aCmd.includes(q) ? 1 : 2
        const bScore = bCmd.startsWith(q) ? 0 : bCmd.includes(q) ? 1 : 2
        return aScore - bScore
      })
      .slice(0, 5)
  }, [inputVal, isBrowsingHistory])

  const executeCommand = useCallback(
    (cmdRaw: string) => {
      const trimmed = cmdRaw.trim()
      if (!trimmed) return

      const parts = trimmed.split(/\s+/)
      const commandLower = parts[0]?.toLowerCase() || ''
      const arg = parts.slice(1).join(' ').toLowerCase()
      const entryId = Math.random().toString(36).substring(2, 9)
      const time = getTimestamp()

      setCommandHistory((prev) => [...prev, trimmed])
      setHistoryIndex(-1)
      setIsBrowsingHistory(false)
      setHasNavigatedSuggestions(false)
      setInputVal('')
      setSelectedSuggestionIdx(0)

      if (commandLower === 'clear') {
        setEntries([])
        return
      }

      if (commandLower === 'exit' || commandLower === 'quit') {
        setIsOpen(false)
        return
      }

      let outputNode: React.ReactNode = null
      let rawText = ''

      switch (commandLower) {
        case 'help': {
          rawText = COMMAND_CATALOG.map((c) => `${c.cmd.padEnd(20)} ${c.description}`).join('\n')
          outputNode = (
            <div className="space-y-2 text-xs">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] font-semibold">
                // Command Reference
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {COMMAND_CATALOG.filter((c) => c.cmd !== 'help').map((c) => (
                  <button
                    key={c.cmd}
                    type="button"
                    onClick={() => execRef.current(c.cmd)}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-left transition-colors cursor-pointer"
                    style={{ background: 'var(--bg-elevated)' }}
                  >
                    <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)] truncate">
                      {c.cmd}
                    </span>
                    <span className="text-[11px] text-[var(--text-tertiary)] truncate">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )
          break
        }

        case 'goto': {
          const valid = ['home', 'experience', 'tracks', 'projects', 'skills', 'labs', 'about', 'contact']
          if (!arg || !valid.includes(arg)) {
            rawText = `Usage: goto <section> (${valid.join(', ')})`
            outputNode = (
              <div className="text-xs text-[var(--text-secondary)]">
                Usage: <span className="font-mono font-semibold text-[var(--text-primary)]">goto</span> [{valid.join(' | ')}]
              </div>
            )
          } else {
            setIsOpen(false)
            setTimeout(() => {
              const el = document.getElementById(arg)
              if (el) {
                const top = arg === 'home' ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90)
                window.scrollTo({ top, behavior: 'smooth' })
              }
            }, 140)
            rawText = `Scrolled to #${arg}`
            outputNode = (
              <div className="text-xs font-mono text-[var(--accent)]">
                Scrolling to #{arg}...
              </div>
            )
          }
          break
        }

        case 'open': {
          const match = projectsData.find(
            (p) =>
              p.id.toLowerCase() === arg ||
              p.slug.toLowerCase().includes(arg) ||
              p.name.toLowerCase().includes(arg)
          )
          if (!arg || !match) {
            rawText = 'Specify a project: open aeroguard | phoenixsec | netdeceive | neo | pantherpos'
            outputNode = (
              <div className="text-xs text-[var(--text-secondary)]">
                Specify project:{' '}
                <span className="font-mono text-[var(--text-primary)]">
                  open aeroguard | phoenixsec | netdeceive | neo | pantherpos
                </span>
              </div>
            )
          } else {
            setIsOpen(false)
            setTimeout(() => {
              const newUrl = `${window.location.pathname}?project=${match.slug}`
              try {
                window.history.pushState({ project: match.slug }, '', newUrl)
                window.dispatchEvent(new PopStateEvent('popstate'))
              } catch {
                window.location.hash = `project/${match.slug}`
              }
            }, 120)
            rawText = `Opening dossier: ${match.name}`
            outputNode = (
              <div className="text-xs font-mono text-[var(--accent)]">
                Opening {match.name} dossier...
              </div>
            )
          }
          break
        }

        case 'theme': {
          toggle()
          const nextTheme = theme === 'dark' ? 'light' : 'dark'
          rawText = `Switched portfolio theme to ${nextTheme} mode`
          outputNode = (
            <div className="text-xs text-[var(--text-secondary)]">
              Appearance switched to{' '}
              <span className="font-mono font-semibold text-[var(--accent)] uppercase">{nextTheme}</span> mode.
            </div>
          )
          break
        }

        case 'aeroguard': {
          rawText = `[AeroGuard WIDS/WIPS] Scapy Monitor Active
  BSSID 7C:8B:CA:19:4E:02 | Channel: 36
  Isolation Forest RSSI Score: -0.84 (Spoofed Rogue AP)
  Management Frame Burst: 42 deauth/sec -> WIPS countermeasure active
  PCAP Export: ./captures/rogue_ap_forensic.pcap`
          outputNode = (
            <div
              className="p-3 rounded-xl border border-[var(--border)] space-y-1.5 text-xs font-mono"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <div className="text-[11px] font-semibold text-[var(--accent)]">
                // AeroGuard WIDS · Scapy + Isolation Forest
              </div>
              <div className="text-[var(--text-secondary)]">
                BSSID: <span className="text-[var(--text-primary)] font-semibold">7C:8B:CA:19:4E:02</span> · Channel 36
              </div>
              <div style={{ color: 'var(--color-error)' }}>
                ! RSSI Anomaly (-0.84): Evil Twin SSID fingerprint detected
              </div>
              <div style={{ color: 'var(--color-warning)' }}>
                ! Deauth Flood (42 frames/s) &rarr; WIPS containment active
              </div>
              <div style={{ color: 'var(--color-success)' }}>
                ✓ Evidence exported to captures/rogue_ap_forensic.pcap
              </div>
            </div>
          )
          break
        }

        case 'netdeceive': {
          rawText = `[NetDeceive Reactive Engine]
  Inbound Probe: nmap -sV 192.168.10.44 -> Port 2222 (Decoy SSH)
  Action: Dynamic tarpit engaged | LLM shell emulation active
  MITRE ATT&CK Mapping: T1046 (Network Service Discovery), T1110 (Brute Force)`
          outputNode = (
            <div
              className="p-3 rounded-xl border border-[var(--border)] space-y-1.5 text-xs font-mono"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <div className="text-[11px] font-semibold text-[var(--accent)]">
                // NetDeceive · Adaptive Honeypot Telemetry
              </div>
              <div className="text-[var(--text-secondary)]">
                Inbound Probe: <span className="text-[var(--text-primary)] font-semibold">nmap -sV</span> on Decoy Port 2222
              </div>
              <div style={{ color: 'var(--color-warning)' }}>
                ! Reactive Engine: Tarpit delay engaged + LLM SSH emulation
              </div>
              <div style={{ color: 'var(--color-success)' }}>
                ✓ Session tagged: MITRE ATT&amp;CK T1046 · T1110
              </div>
            </div>
          )
          break
        }

        case 'about': {
          rawText = `${siteConfig.name} — BCA Cyber Security (2024–2027), Jain Deemed-To-Be University, Kochi.`
          outputNode = (
            <div className="space-y-1.5 text-xs">
              <div className="font-display font-bold text-sm text-[var(--text-primary)]">{siteConfig.name}</div>
              <div className="font-mono text-[11px] text-[var(--accent)]">
                BCA Cyber Security (2024–2027) · Jain Deemed-To-Be University, Kochi
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed font-sans">
                {siteConfig.introduction}
              </p>
            </div>
          )
          break
        }

        case 'projects': {
          rawText = projectsData.map((p) => `[${p.index}] ${p.name} — ${p.githubUrl || p.releaseUrl}`).join('\n')
          outputNode = (
            <div className="space-y-2 text-xs">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] font-semibold">
                // Selected Engineering Work ({projectsData.length})
              </div>
              <div className="space-y-2">
                {projectsData.map((p) => {
                  const url = p.githubUrl || p.releaseUrl
                  return (
                    <div
                      key={p.slug}
                      className="p-2.5 rounded-xl border border-[var(--border)] space-y-1"
                      style={{ background: 'var(--bg-elevated)' }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-[var(--text-primary)]">
                          <span className="font-mono text-[var(--accent)] mr-1.5">[{p.index}]</span>
                          {p.name}
                        </span>
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <button
                            type="button"
                            onClick={() => execRef.current(`open ${p.id}`)}
                            className="text-[var(--accent)] hover:underline cursor-pointer"
                          >
                            dossier
                          </button>
                          {url && (
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-0.5"
                            >
                              <span>{p.isPrivateRepo ? 'releases' : 'github'}</span>
                              <ArrowUpRight size={10} />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-[var(--text-secondary)] text-[11px] font-sans leading-relaxed">
                        {p.shortDescription}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          )
          break
        }

        case 'skills': {
          rawText = skillCategories.map((c) => `${c.name}: ${c.skills.map((s) => s.name).join(', ')}`).join('\n')
          outputNode = (
            <div className="space-y-2.5 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="space-y-1">
                  <div className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    <span className="text-[var(--accent)] mr-1.5">// {cat.index}</span>
                    {cat.name}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span key={s.name} className="tech-badge text-[10px]">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )
          break
        }

        case 'experience': {
          rawText = experiences.map((e) => `${e.role} @ ${e.company} (${e.period})`).join('\n')
          outputNode = (
            <div className="space-y-2 text-xs">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="p-2.5 rounded-xl border border-[var(--border)] space-y-1"
                  style={{ background: 'var(--bg-elevated)' }}
                >
                  <div className="font-display font-bold text-[var(--text-primary)]">{exp.role}</div>
                  <div className="font-mono text-[11px] text-[var(--accent)]">
                    {exp.company} · {exp.period}
                  </div>
                  <div className="text-[var(--text-secondary)] text-[11px] font-sans leading-relaxed">
                    {exp.description}
                  </div>
                </div>
              ))}
              <div className="text-[var(--text-tertiary)] text-[11px] font-mono pt-1">
                Activities: {activities.map((a) => `${a.title} (${a.period})`).join(' · ')}
              </div>
            </div>
          )
          break
        }

        case 'labs': {
          const labs = securityLabsData.filter((l) => !l.isPlaceholder)
          rawText = labs.map((l) => `[${l.platform}] ${l.title}`).join('\n')
          outputNode = (
            <div className="space-y-1.5 text-xs">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] font-semibold">
                // Security Labs &amp; Writeups ({labs.length})
              </div>
              <div className="space-y-1">
                {labs.map((l) => (
                  <div key={l.id} className="text-[var(--text-secondary)]">
                    <span className="font-mono text-[var(--accent)] mr-1.5">[{l.platform}]</span>
                    <span className="text-[var(--text-primary)]">{l.title}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://github.com/thefayid/Fayid-Writeups-"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)] hover:underline pt-1"
              >
                <span>Open Fayid-Writeups- on GitHub</span>
                <ArrowUpRight size={11} />
              </a>
            </div>
          )
          break
        }

        case 'certs':
        case 'credentials': {
          const certs = credentialsData.filter((c) => c.type === 'certification')
          rawText = certs.map((c) => `${c.title} (${c.issuer})`).join('\n')
          outputNode = (
            <div className="space-y-1.5 text-xs">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] font-semibold">
                // Coursework &amp; Certifications ({certs.length})
              </div>
              {certs.map((c) => (
                <div key={c.id} className="text-[var(--text-primary)]">
                  <span className="font-mono mr-1.5" style={{ color: 'var(--color-success)' }}>✓</span>
                  {c.title} <span className="text-[var(--text-tertiary)]">— {c.issuer}</span>
                </div>
              ))}
            </div>
          )
          break
        }

        case 'contact': {
          rawText = `${siteConfig.email} | ${siteConfig.phone}`
          outputNode = (
            <div className="space-y-1 text-xs text-[var(--text-secondary)] font-mono">
              <div>
                Email:{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-[var(--accent)] hover:underline">
                  {siteConfig.email}
                </a>
              </div>
              <div>
                Phone:{' '}
                <a href={`tel:${siteConfig.phone}`} className="text-[var(--text-primary)] hover:underline">
                  {siteConfig.phone}
                </a>
              </div>
              <div>Location: {siteConfig.location}</div>
            </div>
          )
          break
        }

        case 'resume':
        case 'cv': {
          window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer')
          rawText = `Opening ${siteConfig.resumeUrl}`
          outputNode = (
            <div className="text-xs font-mono text-[var(--accent)]">
              Opening Rahman_Fayid_PM_CV.pdf in new tab...
            </div>
          )
          break
        }

        case 'github': {
          window.open('https://github.com/thefayid', '_blank', 'noopener,noreferrer')
          rawText = 'https://github.com/thefayid'
          outputNode = (
            <div className="text-xs font-mono text-[var(--accent)]">Opening github.com/thefayid...</div>
          )
          break
        }

        case 'linkedin': {
          window.open('https://www.linkedin.com/in/rahmanfayid/', '_blank', 'noopener,noreferrer')
          rawText = 'https://www.linkedin.com/in/rahmanfayid/'
          outputNode = (
            <div className="text-xs font-mono text-[var(--accent)]">
              Opening linkedin.com/in/rahmanfayid...
            </div>
          )
          break
        }

        case 'whoami': {
          rawText = `${siteConfig.name} — ${siteConfig.location}`
          outputNode = (
            <div className="space-y-0.5 text-xs">
              <div className="font-display font-bold text-sm text-[var(--text-primary)]">{siteConfig.name}</div>
              <div className="text-[var(--text-secondary)]">
                BCA Cyber Security (2024–2027) · Jain Deemed-To-Be University, Kochi
              </div>
              <div className="font-mono text-[11px] text-[var(--accent)]">
                SOC Operations · Network Security · AppSec
              </div>
            </div>
          )
          break
        }

        case 'ls': {
          rawText = 'experience/ tracks/ projects/ skills/ labs/ about.md contact/ Rahman_Fayid_PM_CV.pdf'
          outputNode = (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
              {['experience', 'tracks', 'projects', 'skills', 'labs', 'about', 'contact'].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => execRef.current(`goto ${sec}`)}
                  className="text-left text-[var(--accent)] hover:underline cursor-pointer"
                >
                  {sec}/
                </button>
              ))}
              <button
                type="button"
                onClick={() => execRef.current('cv')}
                className="text-left text-[var(--text-primary)] font-semibold hover:underline cursor-pointer"
              >
                Rahman_Fayid_PM_CV.pdf
              </button>
            </div>
          )
          break
        }

        default: {
          rawText = `command not found: ${commandLower}`
          outputNode = (
            <div className="text-xs font-mono text-[var(--text-secondary)]">
              Unknown command: <span className="font-semibold text-[var(--text-primary)]">{commandLower}</span>. Type{' '}
              <button
                type="button"
                onClick={() => execRef.current('help')}
                className="text-[var(--accent)] underline cursor-pointer"
              >
                help
              </button>{' '}
              for available commands.
            </div>
          )
        }
      }

      setEntries((prev) => [
        ...prev,
        { id: entryId, command: trimmed, timestamp: time, output: outputNode, rawText },
      ])
    },
    [theme, toggle]
  )

  useEffect(() => {
    execRef.current = executeCommand
  }, [executeCommand])

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const trimmedLower = inputVal.trim().toLowerCase()
      const firstWord = trimmedLower.split(/\s+/)[0] || ''
      const shouldRunSuggestion =
        filteredSuggestions.length > 0 &&
        (hasNavigatedSuggestions || !KNOWN_COMMANDS.has(firstWord))
      if (shouldRunSuggestion) {
        const chosen = filteredSuggestions[selectedSuggestionIdx]
        if (chosen) {
          executeCommand(chosen.cmd)
          return
        }
      }
      executeCommand(inputVal)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (filteredSuggestions.length > 0 && !isBrowsingHistory) {
        setHasNavigatedSuggestions(true)
        setSelectedSuggestionIdx((prev) => Math.max(0, prev - 1))
        return
      }
      if (commandHistory.length === 0) return
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
      setIsBrowsingHistory(true)
      setHasNavigatedSuggestions(false)
      setHistoryIndex(nextIndex)
      setInputVal(commandHistory[nextIndex] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (filteredSuggestions.length > 0 && !isBrowsingHistory) {
        setHasNavigatedSuggestions(true)
        setSelectedSuggestionIdx((prev) => Math.min(filteredSuggestions.length - 1, prev + 1))
        return
      }
      if (historyIndex === -1) return
      const nextIndex = historyIndex + 1
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1)
        setIsBrowsingHistory(false)
        setInputVal('')
      } else {
        setIsBrowsingHistory(true)
        setHistoryIndex(nextIndex)
        setInputVal(commandHistory[nextIndex] || '')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const first = filteredSuggestions[selectedSuggestionIdx] || filteredSuggestions[0]
      if (first) {
        setHasNavigatedSuggestions(false)
        setInputVal(first.cmd)
      }
    }
  }

  const copyEntryText = (entry: CommandEntry) => {
    if (!entry.rawText) return
    navigator.clipboard.writeText(entry.rawText).then(
      () => {
        setCopiedId(entry.id)
        setTimeout(() => setCopiedId(null), 2000)
      },
      () => {}
    )
  }

  return (
    <>
      {/* ── Minimal Site-Native Floating Launcher Pill ── */}
      {!isOpen && !isModalActive && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 select-none">
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-strong)] transition-colors duration-200 cursor-pointer hover:border-[var(--accent)]"
            style={{
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--shadow-md)',
            }}
            aria-label="Open interactive command shell (Ctrl+K)"
            title="Open Command Shell (` or Ctrl+K)"
          >
            <TerminalIcon size={13} className="text-[var(--accent)]" />
            <span className="font-mono text-[11px] font-semibold">Shell</span>
            <kbd
              className="hidden sm:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--border)]"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-tertiary)' }}
            >
              ⌘K
            </kbd>
          </motion.button>
        </div>
      )}

      {/* ── Theme-Native Architectural Command Drawer / Palette ── */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            {/* Soft Theme-Matched Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 backdrop-blur-sm"
              style={{
                background:
                  theme === 'light' ? 'rgba(15, 23, 42, 0.24)' : 'rgba(8, 9, 11, 0.72)',
              }}
            />

            {/* Main Container matching .project-card-item & site CSS tokens */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className={`relative z-10 flex flex-col rounded-[var(--radius-xl)] border border-[var(--border-strong)] overflow-hidden ${
                isMaximized
                  ? 'w-full h-full max-w-4xl max-h-[88vh]'
                  : 'w-full max-w-[660px] h-[500px] max-h-[84vh]'
              }`}
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--shadow-lg)',
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Interactive Portfolio Shell"
            >
              {/* Prompt Header matching Header.tsx aesthetic */}
              <div
                className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[var(--border)] shrink-0"
                style={{ background: 'var(--bg-card)' }}
              >
                <div className="flex items-center gap-1.5 shrink-0 font-mono text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">fayid</span>
                  <span className="text-[var(--accent)] font-bold">://</span>
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => {
                    setInputVal(e.target.value)
                    setIsBrowsingHistory(false)
                    setHasNavigatedSuggestions(false)
                    setHistoryIndex(-1)
                    setSelectedSuggestionIdx(0)
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Run command or jump to section (e.g. aeroguard, open phoenixsec, cv)..."
                  className="flex-1 min-w-0 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 font-mono text-xs sm:text-[13px] placeholder:text-[var(--text-tertiary)]"
                  style={{ color: 'var(--text-primary)' }}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />

                {/* Minimal Utility Controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {entries.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setEntries([])}
                      className="p-1.5 rounded-full border border-transparent hover:border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      title="Clear output"
                      aria-label="Clear output"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={toggle}
                    className="p-1.5 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    style={{ background: 'var(--bg-elevated)' }}
                    title="Toggle Light / Dark theme"
                    aria-label="Toggle theme"
                  >
                    {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMaximized((p) => !p)}
                    className="hidden sm:inline-flex p-1.5 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    style={{ background: 'var(--bg-elevated)' }}
                    title={isMaximized ? 'Restore size' : 'Expand window'}
                    aria-label="Toggle expand"
                  >
                    {isMaximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    style={{ background: 'var(--bg-elevated)' }}
                    title="Close (Esc)"
                    aria-label="Close shell"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>

              {/* Typeahead Autocomplete Strip */}
              {filteredSuggestions.length > 0 && (
                <div
                  className="border-b border-[var(--border)] px-2.5 py-2 space-y-1 shrink-0"
                  style={{ background: 'var(--bg-elevated)' }}
                >
                  {filteredSuggestions.map((item, idx) => {
                    const active = idx === selectedSuggestionIdx
                    return (
                      <button
                        key={item.cmd}
                        type="button"
                        onClick={() => executeCommand(item.cmd)}
                        onMouseEnter={() => setSelectedSuggestionIdx(idx)}
                        className="w-full px-3 py-1.5 rounded-lg flex items-center justify-between gap-3 text-left font-mono text-xs transition-colors cursor-pointer"
                        style={{
                          background: active ? 'var(--bg-card)' : 'transparent',
                          border: active ? '1px solid var(--accent-border)' : '1px solid transparent',
                        }}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="font-semibold truncate"
                            style={{ color: active ? 'var(--accent)' : 'var(--text-primary)' }}
                          >
                            {item.cmd}
                          </span>
                          <span className="text-[11px] text-[var(--text-tertiary)] truncate hidden sm:inline">
                            {item.description}
                          </span>
                        </div>
                        <span className="text-[10px] text-[var(--text-tertiary)] shrink-0 flex items-center gap-1">
                          <span>{item.group}</span>
                          {active && <CornerDownLeft size={10} className="text-[var(--accent)]" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Body: Clean Editorial Index when empty OR Session Output */}
              <div
                ref={terminalBodyRef}
                className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-5 select-text"
                onClick={() => inputRef.current?.focus()}
              >
                {entries.length === 0 ? (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-[var(--border-subtle)] flex items-baseline justify-between gap-4">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] font-semibold block mb-1">
                          // CLI Directory
                        </span>
                        <p className="text-xs text-[var(--text-secondary)]">
                          Select a command below or type directly in the prompt above.
                        </p>
                      </div>
                    </div>

                    {(['Simulations', 'Navigation', 'Directory'] as const).map((group) => {
                      const items = COMMAND_CATALOG.filter((c) => c.group === group).slice(0, 4)
                      return (
                        <div key={group} className="space-y-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-tertiary)] font-medium block">
                            {group}
                          </span>
                          <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border)] overflow-hidden">
                            {items.map((item) => (
                              <button
                                key={item.cmd}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  execRef.current(item.cmd)
                                }}
                                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group hover:bg-[var(--bg-elevated)]"
                                style={{ background: 'var(--bg-card)' }}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 min-w-0">
                                  <span className="font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                                    {item.cmd}
                                  </span>
                                  <span className="text-[11px] sm:text-xs text-[var(--text-tertiary)] truncate">
                                    {item.description}
                                  </span>
                                </div>
                                <CornerDownLeft
                                  size={12}
                                  className="text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--accent)] transition-opacity shrink-0"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id} className="space-y-2">
                      <div className="flex items-center justify-between gap-2 group">
                        <div className="flex items-center gap-1.5 font-mono text-xs">
                          <span className="text-[var(--accent)] font-bold">$</span>
                          <span className="font-semibold text-[var(--text-primary)]">{entry.command}</span>
                        </div>

                        <div className="flex items-center gap-2 font-mono">
                          <span className="text-[10px] text-[var(--text-tertiary)]">{entry.timestamp}</span>
                          {entry.rawText && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                copyEntryText(entry)
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity px-1.5 py-0.5 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer text-[10px] inline-flex items-center gap-1"
                              style={{ background: 'var(--bg-elevated)' }}
                            >
                              {copiedId === entry.id ? (
                                <Check size={11} style={{ color: 'var(--color-success)' }} />
                              ) : (
                                <Copy size={11} />
                              )}
                              <span>{copiedId === entry.id ? 'Copied' : 'Copy'}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="pl-3.5 border-l-2 border-[var(--border)] py-0.5">{entry.output}</div>
                    </div>
                  ))
                )}
              </div>

              {/* Clean Minimal Keyboard Hints Footer */}
              <div
                className="px-4 sm:px-5 py-2.5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--text-tertiary)] select-none shrink-0"
                style={{ background: 'var(--bg-elevated)' }}
              >
                <div className="flex items-center gap-3">
                  <span>
                    <kbd
                      className="px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--text-secondary)]"
                      style={{ background: 'var(--bg-card)' }}
                    >
                      Tab
                    </kbd>{' '}
                    complete
                  </span>
                  <span>
                    <kbd
                      className="px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--text-secondary)]"
                      style={{ background: 'var(--bg-card)' }}
                    >
                      ↑↓
                    </kbd>{' '}
                    navigate
                  </span>
                  <span>
                    <kbd
                      className="px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--text-secondary)]"
                      style={{ background: 'var(--bg-card)' }}
                    >
                      Esc
                    </kbd>{' '}
                    close
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => execRef.current('help')}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    help
                  </button>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => execRef.current('cv')}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    open cv
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
