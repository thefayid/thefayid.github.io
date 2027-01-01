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
  Search,
  Shield,
  Radar,
  FolderGit2,
  FileText,
  Compass,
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
  group: 'Demos' | 'Navigate' | 'Inspect' | 'System'
  icon: typeof TerminalIcon
}

const COMMAND_CATALOG: CommandAction[] = [
  { cmd: 'aeroguard --scan', label: 'AeroGuard Scan', description: 'Run simulated 802.11 WIDS anomaly trace', group: 'Demos', icon: Shield },
  { cmd: 'netdeceive --mitre', label: 'NetDeceive Trap', description: 'Inspect reactive tarpit & MITRE T1046 log', group: 'Demos', icon: Radar },
  { cmd: 'open aeroguard', label: 'Inspect AeroGuard', description: 'Open AeroGuard WIDS/WIPS dossier', group: 'Navigate', icon: FolderGit2 },
  { cmd: 'open phoenixsec', label: 'Inspect PhoenixSec', description: 'Open DevSecOps pipeline dossier', group: 'Navigate', icon: FolderGit2 },
  { cmd: 'open netdeceive', label: 'Inspect NetDeceive', description: 'Open adaptive honeypot dossier', group: 'Navigate', icon: FolderGit2 },
  { cmd: 'goto experience', label: 'Experience', description: 'Jump to SOC & Kerala Police internships', group: 'Navigate', icon: Compass },
  { cmd: 'goto projects', label: 'Projects', description: 'Jump to selected security systems', group: 'Navigate', icon: Compass },
  { cmd: 'goto labs', label: 'Labs & Writeups', description: 'Jump to TryHackMe & HTB labs', group: 'Navigate', icon: Compass },
  { cmd: 'goto contact', label: 'Contact', description: 'Jump to direct email composer', group: 'Navigate', icon: Compass },
  { cmd: 'projects', label: 'List Projects', description: 'Print all flagship repositories & stacks', group: 'Inspect', icon: FolderGit2 },
  { cmd: 'experience', label: 'List Experience', description: 'Print internships and conference activities', group: 'Inspect', icon: Shield },
  { cmd: 'skills', label: 'List Skills', description: 'Print categorized technical tooling', group: 'Inspect', icon: TerminalIcon },
  { cmd: 'labs', label: 'List Labs', description: 'Print TryHackMe, HTB & CYLAB modules', group: 'Inspect', icon: Radar },
  { cmd: 'certs', label: 'List Certifications', description: 'Print 6 completed courses & certifications', group: 'Inspect', icon: FileText },
  { cmd: 'whoami', label: 'Operator Identity', description: 'Print profile, university & current focus', group: 'Inspect', icon: TerminalIcon },
  { cmd: 'cv', label: 'Open Official CV', description: 'Launch Rahman_Fayid_PM_CV.pdf in new tab', group: 'System', icon: FileText },
  { cmd: 'theme', label: 'Toggle Theme', description: 'Switch between light and dark mode', group: 'System', icon: Sun },
  { cmd: 'help', label: 'All Commands', description: 'Show full command reference table', group: 'System', icon: TerminalIcon },
]

export function PortfolioTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [inputVal, setInputVal] = useState('')
  const [historyIndex, setHistoryIndex] = useState<number>(-1)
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
    if (isOpen) {
      scrollToBottom()
      setTimeout(() => inputRef.current?.focus(), 80)
    }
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
        setIsOpen(false)
      }
    }

    const handleCustomToggle = () => setIsOpen((prev) => !prev)

    window.addEventListener('keydown', handleGlobalKey)
    window.addEventListener('toggle-portfolio-terminal', handleCustomToggle)
    return () => {
      window.removeEventListener('keydown', handleGlobalKey)
      window.removeEventListener('toggle-portfolio-terminal', handleCustomToggle)
    }
  }, [isOpen])

  // Live filtered command suggestions while typing
  const filteredSuggestions = useMemo(() => {
    const q = inputVal.trim().toLowerCase()
    if (!q) return []
    return COMMAND_CATALOG.filter(
      (item) =>
        item.cmd.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    ).slice(0, 5)
  }, [inputVal])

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
              <div className="text-sky-400 font-semibold">Command Reference</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-slate-300">
                {COMMAND_CATALOG.filter((c) => c.cmd !== 'help').map((c) => (
                  <button
                    key={c.cmd}
                    type="button"
                    onClick={() => execRef.current(c.cmd)}
                    className="text-left hover:text-sky-300 transition-colors cursor-pointer truncate"
                  >
                    <span className="text-emerald-400 font-semibold">{c.cmd}</span>
                    <span className="text-slate-500"> — {c.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )
          break
        }

        case 'goto': {
          const valid = ['home', 'experience', 'projects', 'skills', 'labs', 'about', 'contact']
          if (!arg || !valid.includes(arg)) {
            rawText = `Usage: goto <section> (${valid.join(', ')})`
            outputNode = (
              <div className="text-xs text-amber-300">
                Usage: <span className="font-bold">goto</span> [{valid.join(' | ')}]
              </div>
            )
          } else {
            setIsOpen(false)
            setTimeout(() => {
              const el = document.getElementById(arg)
              if (el) {
                const top = arg === 'home' ? 0 : Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 90)
                window.scrollTo({ top, behavior: 'smooth' })
              }
            }, 140)
            rawText = `Scrolled to #${arg}`
            outputNode = <div className="text-xs text-emerald-400">Navigating to #{arg}...</div>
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
              <div className="text-xs text-amber-300">
                Specify project: <span className="text-slate-200">open aeroguard | phoenixsec | netdeceive | neo | pantherpos</span>
              </div>
            )
          } else {
            setIsOpen(false)
            setTimeout(() => {
              window.location.hash = `project/${match.slug}`
            }, 120)
            rawText = `Opening dossier: ${match.name}`
            outputNode = <div className="text-xs text-emerald-400">Opening {match.name} dossier...</div>
          }
          break
        }

        case 'theme': {
          toggle()
          const nextTheme = theme === 'dark' ? 'light' : 'dark'
          rawText = `Switched portfolio theme to ${nextTheme} mode`
          outputNode = (
            <div className="text-xs text-emerald-400">
              Theme switched &rarr; <span className="font-bold uppercase">{nextTheme}</span> mode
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
            <div className="space-y-1.5 text-xs">
              <div className="text-sky-400 font-bold">[AeroGuard WIDS/WIPS] // Scapy + Isolation Forest Output</div>
              <div className="text-slate-300">BSSID: <span className="text-slate-100">7C:8B:CA:19:4E:02</span> · Channel 36</div>
              <div className="text-rose-400 font-semibold">! Isolation Forest RSSI Anomaly (-0.84): Evil Twin Signature Detected</div>
              <div className="text-amber-300">! Deauth Flood (42 frames/s) -&gt; WIPS mitigation engaged</div>
              <div className="text-emerald-400">✓ Forensic dump saved to captures/rogue_ap_forensic.pcap</div>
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
            <div className="space-y-1.5 text-xs">
              <div className="text-rose-400 font-bold">[NetDeceive] // Adaptive Honeypot Telemetry</div>
              <div className="text-slate-300">Inbound Probe: <span className="text-slate-100">nmap -sV</span> detected on Decoy Port 2222</div>
              <div className="text-amber-300">! Reactive Engine: Tarpit delay active + LLM SSH shell emulation</div>
              <div className="text-emerald-400">✓ Standardized log tagged: MITRE ATT&amp;CK T1046 · T1110</div>
            </div>
          )
          break
        }

        case 'about': {
          rawText = `${siteConfig.name} — BCA Cyber Security (2024–2027), Jain Deemed-To-Be University, Kochi.`
          outputNode = (
            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="text-slate-100 font-bold">{siteConfig.name}</div>
              <div className="text-emerald-400">BCA Cyber Security (2024–2027) · Jain Deemed-To-Be University, Kochi</div>
              <p className="leading-relaxed">
                Blue Team / SOC intern at Elevance Skills &amp; Cyber Crime intern at Kerala Police. Building wireless intrusion prevention systems, adaptive honeypots, and DevSecOps security pipelines.
              </p>
            </div>
          )
          break
        }

        case 'projects': {
          rawText = projectsData.map((p) => `[${p.index}] ${p.name} — ${p.githubUrl || p.releaseUrl}`).join('\n')
          outputNode = (
            <div className="space-y-2 text-xs">
              <div className="text-sky-400 font-semibold">// Selected Engineering Work ({projectsData.length})</div>
              <div className="grid grid-cols-1 gap-2">
                {projectsData.map((p) => {
                  const url = p.githubUrl || p.releaseUrl
                  return (
                    <div key={p.slug} className="p-2.5 rounded-lg border border-slate-800/90 bg-slate-900/60 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-100">
                          <span className="text-sky-400 mr-1.5">[{p.index}]</span>
                          {p.name}
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => execRef.current(`open ${p.id}`)}
                            className="text-emerald-400 hover:underline cursor-pointer text-[11px]"
                          >
                            inspect
                          </button>
                          {url && (
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sky-400 hover:underline inline-flex items-center gap-0.5 text-[11px]"
                            >
                              <span>{p.isPrivateRepo ? 'releases' : 'repo'}</span>
                              <ArrowUpRight size={10} />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-slate-400 text-[11px]">{p.shortDescription}</p>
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
            <div className="space-y-2 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="space-y-0.5">
                  <div className="text-emerald-400 font-semibold">[{cat.index}] {cat.name}</div>
                  <div className="text-slate-300 pl-3">{cat.skills.map((s) => s.name).join(' · ')}</div>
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
                <div key={exp.id} className="p-2.5 rounded-lg border border-slate-800/90 bg-slate-900/60 space-y-1">
                  <div className="font-bold text-slate-100">{exp.role}</div>
                  <div className="text-emerald-400 text-[11px]">{exp.company} · {exp.period}</div>
                  <div className="text-slate-400 text-[11px]">{exp.description}</div>
                </div>
              ))}
              <div className="text-slate-400 text-[11px] pt-1">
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
              <div className="text-sky-400 font-semibold">// Labs &amp; Writeups ({labs.length})</div>
              {labs.map((l) => (
                <div key={l.id} className="text-slate-300">
                  <span className="text-emerald-400">[{l.platform}]</span> {l.title}
                </div>
              ))}
              <a
                href="https://github.com/thefayid/Fayid-Writeups-"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:underline pt-1"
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
            <div className="space-y-1 text-xs">
              <div className="text-sky-400 font-semibold">// Verified Coursework &amp; Certifications ({certs.length})</div>
              {certs.map((c) => (
                <div key={c.id} className="text-slate-200">
                  <span className="text-emerald-400">✓</span> {c.title} <span className="text-slate-400">— {c.issuer}</span>
                </div>
              ))}
            </div>
          )
          break
        }

        case 'contact': {
          rawText = `${siteConfig.email} | ${siteConfig.phone}`
          outputNode = (
            <div className="space-y-1 text-xs text-slate-300">
              <div>Email: <a href={`mailto:${siteConfig.email}`} className="text-emerald-400 hover:underline">{siteConfig.email}</a></div>
              <div>Phone: <a href={`tel:${siteConfig.phone}`} className="text-sky-400 hover:underline">{siteConfig.phone}</a></div>
              <div>Location: {siteConfig.location}</div>
            </div>
          )
          break
        }

        case 'resume':
        case 'cv': {
          window.open(siteConfig.resumeUrl, '_blank')
          rawText = `Opening ${siteConfig.resumeUrl}`
          outputNode = <div className="text-xs text-emerald-400">Opening official CV PDF in new tab...</div>
          break
        }

        case 'github': {
          window.open('https://github.com/thefayid', '_blank')
          rawText = 'https://github.com/thefayid'
          outputNode = <div className="text-xs text-emerald-400">Opening github.com/thefayid...</div>
          break
        }

        case 'linkedin': {
          window.open('https://www.linkedin.com/in/rahmanfayid/', '_blank')
          rawText = 'https://www.linkedin.com/in/rahmanfayid/'
          outputNode = <div className="text-xs text-emerald-400">Opening linkedin.com/in/rahmanfayid...</div>
          break
        }

        case 'whoami': {
          rawText = `${siteConfig.name} — ${siteConfig.location}`
          outputNode = (
            <div className="space-y-0.5 text-xs text-slate-300">
              <div className="text-emerald-400 font-bold">{siteConfig.name}</div>
              <div>BCA Cyber Security (2024–2027) · Jain Deemed-To-Be University, Kochi</div>
              <div className="text-sky-400">SOC · Network Security · AppSec</div>
            </div>
          )
          break
        }

        case 'ls': {
          rawText = 'experience/ projects/ skills/ labs/ about.md Rahman_Fayid_PM_CV.pdf'
          outputNode = (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {['experience', 'projects', 'skills', 'labs', 'about', 'contact'].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => execRef.current(`goto ${sec}`)}
                  className="text-left text-sky-400 hover:underline cursor-pointer"
                >
                  {sec}/
                </button>
              ))}
              <button
                type="button"
                onClick={() => execRef.current('cv')}
                className="text-left text-amber-300 hover:underline cursor-pointer"
              >
                Rahman_Fayid_PM_CV.pdf
              </button>
            </div>
          )
          break
        }

        default: {
          rawText = `zsh: command not found: ${commandLower}`
          outputNode = (
            <div className="text-xs text-rose-400">
              Unknown command: <span className="font-bold text-slate-100">{commandLower}</span>. Type{' '}
              <button
                type="button"
                onClick={() => execRef.current('help')}
                className="text-emerald-400 underline cursor-pointer"
              >
                help
              </button>{' '}
              to see available commands.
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
      if (filteredSuggestions.length > 0 && !COMMAND_CATALOG.some((c) => c.cmd === inputVal.trim().toLowerCase())) {
        const chosen = filteredSuggestions[selectedSuggestionIdx]
        if (chosen) {
          executeCommand(chosen.cmd)
          return
        }
      }
      executeCommand(inputVal)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (filteredSuggestions.length > 0) {
        setSelectedSuggestionIdx((prev) => Math.max(0, prev - 1))
        return
      }
      if (commandHistory.length === 0) return
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInputVal(commandHistory[nextIndex] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (filteredSuggestions.length > 0) {
        setSelectedSuggestionIdx((prev) => Math.min(filteredSuggestions.length - 1, prev + 1))
        return
      }
      if (historyIndex === -1) return
      const nextIndex = historyIndex + 1
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1)
        setInputVal('')
      } else {
        setHistoryIndex(nextIndex)
        setInputVal(commandHistory[nextIndex] || '')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const first = filteredSuggestions[selectedSuggestionIdx] || filteredSuggestions[0]
      if (first) {
        setInputVal(first.cmd)
      }
    }
  }

  const copyEntryText = (entry: CommandEntry) => {
    if (!entry.rawText) return
    navigator.clipboard.writeText(entry.rawText)
    setCopiedId(entry.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <>
      {/* ── Minimal Theme-Matched Floating Launcher Pill ── */}
      {!isOpen && !isModalActive && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 select-none">
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-strong)] transition-all duration-200 cursor-pointer shadow-lg backdrop-blur-md hover:border-[var(--accent)]"
            style={{
              background: 'color-mix(in srgb, var(--bg-card) 92%, transparent)',
              color: 'var(--text-primary)',
            }}
            aria-label="Open interactive command shell (Ctrl+K)"
            title="Open Command Shell (` or Ctrl+K)"
          >
            <TerminalIcon size={13} className="text-[var(--accent)]" />
            <span className="font-mono text-[11px] font-semibold">Shell</span>
            <kbd className="hidden sm:inline-block font-mono text-[10px] text-[var(--text-tertiary)] px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border)]">
              ⌘K
            </kbd>
          </motion.button>
        </div>
      )}

      {/* ── Centered Raycast/Warp-Style Command Shell Overlay ── */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            {/* Dimmed Backdrop (click outside to dismiss) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs"
            />

            {/* Main Glass Shell Container */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className={`relative z-10 flex flex-col rounded-2xl border border-slate-700/75 shadow-2xl overflow-hidden text-slate-200 ${
                isMaximized
                  ? 'w-full h-full max-w-5xl max-h-[90vh]'
                  : 'w-full max-w-[680px] h-[520px] max-h-[84vh]'
              }`}
              style={{
                background: 'linear-gradient(180deg, rgba(13, 18, 32, 0.98) 0%, rgba(9, 13, 24, 0.98) 100%)',
                boxShadow: '0 28px 70px -12px rgba(2, 6, 23, 0.78), 0 0 0 1px rgba(59, 130, 246, 0.18)',
              }}
              role="dialog"
              aria-label="Interactive Portfolio Shell"
            >
              {/* Top Accent Hairline */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-500/80 to-transparent shrink-0" />

              {/* Clean Header & Inline Command Input (Raycast-style Top Search/Prompt) */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800/90 bg-slate-900/55 shrink-0">
                <div className="flex items-center gap-2 shrink-0 text-sky-400">
                  <Search size={15} />
                  <span className="font-mono text-xs font-semibold text-emerald-400 hidden xs:inline">
                    fayid@shell
                  </span>
                  <span className="font-mono text-xs text-slate-500 hidden xs:inline">$</span>
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => {
                    setInputVal(e.target.value)
                    setSelectedSuggestionIdx(0)
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command or filter actions (e.g. aeroguard, goto labs, cv)..."
                  className="flex-1 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 font-mono text-xs sm:text-[13px] text-slate-100 placeholder:text-slate-500"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />

                {/* Right Utility Controls */}
                <div className="flex items-center gap-1 shrink-0">
                  {entries.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setEntries([])}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
                      title="Clear session output"
                      aria-label="Clear output"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={toggle}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
                    title="Toggle Light / Dark theme"
                    aria-label="Toggle theme"
                  >
                    {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMaximized((p) => !p)}
                    className="hidden sm:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
                    title={isMaximized ? 'Restore size' : 'Expand window'}
                    aria-label="Toggle expand"
                  >
                    {isMaximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
                    title="Close (Esc)"
                    aria-label="Close shell"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* Live Typeahead Autocomplete Bar (Appears only while typing) */}
              {filteredSuggestions.length > 0 && (
                <div className="border-b border-slate-800/90 bg-slate-900/95 px-2 py-1.5 space-y-0.5 shrink-0">
                  {filteredSuggestions.map((item, idx) => {
                    const ItemIcon = item.icon
                    const active = idx === selectedSuggestionIdx
                    return (
                      <button
                        key={item.cmd}
                        type="button"
                        onClick={() => executeCommand(item.cmd)}
                        onMouseEnter={() => setSelectedSuggestionIdx(idx)}
                        className={`w-full px-3 py-1.5 rounded-lg flex items-center justify-between gap-3 text-left font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-600/20 text-slate-100 border border-blue-500/35'
                            : 'text-slate-300 border border-transparent hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <ItemIcon size={13} className={active ? 'text-sky-400' : 'text-slate-500'} />
                          <span className="font-semibold truncate">{item.cmd}</span>
                          <span className="text-[11px] text-slate-400 truncate hidden sm:inline">
                            {item.description}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 shrink-0 flex items-center gap-1">
                          <span>{item.group}</span>
                          {active && <CornerDownLeft size={10} className="text-sky-400" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Scrollable Workspace Body */}
              <div
                ref={terminalBodyRef}
                className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 font-mono text-xs select-text"
                onClick={() => inputRef.current?.focus()}
              >
                {/* Organized Action Launcher Grid (Cleanly displayed when session is fresh or on demand) */}
                {entries.length === 0 ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                      <div>
                        <div className="text-slate-100 font-semibold text-xs">
                          Rahman Fayid PM <span className="text-slate-500 font-normal">· Command Console</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Run security tool demos, jump to sections, or inspect repositories.
                        </p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                        Ready
                      </span>
                    </div>

                    {/* Grouped Launchers */}
                    {(['Demos', 'Navigate', 'Inspect'] as const).map((group) => {
                      const items = COMMAND_CATALOG.filter((c) => c.group === group).slice(0, 4)
                      return (
                        <div key={group} className="space-y-1.5">
                          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">
                            {group}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {items.map((item) => {
                              const Icon = item.icon
                              return (
                                <button
                                  key={item.cmd}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    execRef.current(item.cmd)
                                  }}
                                  className="p-2.5 rounded-xl border border-slate-800/90 bg-slate-900/55 hover:border-blue-500/45 hover:bg-slate-900 text-left transition-all cursor-pointer flex items-center gap-3 group"
                                >
                                  <div className="p-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-sky-400 group-hover:text-blue-400 shrink-0">
                                    <Icon size={13} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="text-[11px] font-semibold text-slate-100 group-hover:text-sky-300 truncate">
                                      {item.label}
                                    </div>
                                    <div className="text-[10px] text-slate-400 truncate">
                                      $ {item.cmd}
                                    </div>
                                  </div>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  /* Command Execution Stream */
                  entries.map((entry) => (
                    <div key={entry.id} className="space-y-2">
                      <div className="flex items-center justify-between gap-2 group">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-emerald-400 font-bold">fayid@shell</span>
                          <span className="text-slate-600">:</span>
                          <span className="text-sky-400">~</span>
                          <span className="text-slate-500">$</span>
                          <span className="text-slate-100 font-semibold">{entry.command}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-600">{entry.timestamp}</span>
                          {entry.rawText && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                copyEntryText(entry)
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity px-1.5 py-0.5 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer text-[10px] inline-flex items-center gap-1"
                            >
                              {copiedId === entry.id ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                              <span>{copiedId === entry.id ? 'Copied' : 'Copy'}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="pl-3 border-l-2 border-slate-800 py-0.5">{entry.output}</div>
                    </div>
                  ))
                )}
              </div>

              {/* Minimal Keyboard Footer */}
              <div className="px-4 py-2 border-t border-slate-800/90 bg-slate-900/75 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-slate-500 select-none shrink-0">
                <div className="flex items-center gap-3">
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Tab</kbd>{' '}
                    complete
                  </span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">↑↓</kbd>{' '}
                    navigate
                  </span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Esc</kbd>{' '}
                    close
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => execRef.current('help')}
                    className="text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    help
                  </button>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => execRef.current('cv')}
                    className="text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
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
