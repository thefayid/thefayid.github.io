import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Terminal as TerminalIcon,
  X,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  CornerDownLeft,
  Trash2,
  ArrowUpRight,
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

const SUPPORTED_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'experience',
  'labs',
  'certs',
  'contact',
  'resume',
  'open aeroguard',
  'open phoenixsec',
  'open netdeceive',
  'goto experience',
  'goto projects',
  'goto contact',
  'aeroguard --scan',
  'netdeceive --mitre',
  'theme',
  'github',
  'linkedin',
  'whoami',
  'ls',
  'clear',
] as const

const QUICK_COMMANDS = [
  'help',
  'projects',
  'experience',
  'aeroguard --scan',
  'netdeceive --mitre',
  'theme',
  'clear',
]

export function PortfolioTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [inputVal, setInputVal] = useState('')
  const [historyIndex, setHistoryIndex] = useState<number>(-1)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [entries, setEntries] = useState<CommandEntry[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const { theme, toggle } = useThemeContext()
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalBodyRef = useRef<HTMLDivElement>(null)
  const execRef = useRef<(cmd: string) => void>(() => {})

  // Hide dock pill if modal overlay locked scroll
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
      setTimeout(() => inputRef.current?.focus(), 90)
    }
  }, [isOpen, entries, scrollToBottom])

  // Global hotkeys (` or Ctrl/Cmd+K) + custom header event listener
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
          rawText = `FAYID SHELL // Commands:
  projects            List flagship systems & GitHub links
  open <project>      Open dossier (aeroguard, phoenixsec, netdeceive, neo)
  goto <section>      Jump to section (experience, projects, skills, labs, about, contact)
  experience          View internships & engagements
  skills              List technical capabilities
  labs                View TryHackMe, HTB & CYLAB writeups
  certs               Show certifications & coursework
  aeroguard --scan    Run simulated 802.11 WIDS scan trace
  netdeceive --mitre  Show reactive tarpit & MITRE T1046 log
  theme               Toggle Light / Dark mode
  resume / cv         Open official CV PDF
  clear               Reset terminal output`

          outputNode = (
            <div className="space-y-2.5 text-xs">
              <div className="text-sky-400 font-semibold">FAYID SHELL // Available Commands</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-slate-300">
                <div><span className="text-emerald-400 font-bold">projects</span> — Flagship systems</div>
                <div><span className="text-emerald-400 font-bold">open &lt;name&gt;</span> — Open project dossier</div>
                <div><span className="text-emerald-400 font-bold">goto &lt;sec&gt;</span> — Scroll to section</div>
                <div><span className="text-emerald-400 font-bold">experience</span> — SOC &amp; Police internships</div>
                <div><span className="text-emerald-400 font-bold">skills</span> — Categorized stack</div>
                <div><span className="text-emerald-400 font-bold">labs</span> — Writeups &amp; labs</div>
                <div><span className="text-emerald-400 font-bold">certs</span> — 6 CV certifications</div>
                <div><span className="text-emerald-400 font-bold">aeroguard --scan</span> — 802.11 WIDS demo</div>
                <div><span className="text-emerald-400 font-bold">netdeceive --mitre</span> — Honeypot trace</div>
                <div><span className="text-emerald-400 font-bold">theme</span> — Switch light/dark</div>
                <div><span className="text-emerald-400 font-bold">resume</span> — Open CV PDF</div>
                <div><span className="text-emerald-400 font-bold">clear</span> — Clear buffer</div>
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
                const top = arg === 'home' ? 0 : Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 100)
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
              Theme toggled &rarr; <span className="font-bold uppercase">{nextTheme}</span> mode
            </div>
          )
          break
        }

        case 'aeroguard': {
          rawText = `[AeroGuard WIDS/WIPS] Scapy Monitor Active
  BSSID 7C:8B:CA:19:4E:02 | SSID: Corp-WiFi | Channel: 36
  Isolation Forest RSSI Score: -0.84 (Spoofed Rogue AP)
  Management Frame Burst: 42 deauth/sec -> Targeted WIPS countermeasure active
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
              <div className="text-slate-100 font-bold text-sm">{siteConfig.name}</div>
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
            <div className="space-y-2.5 text-xs">
              <div className="text-sky-400 font-semibold">// Selected Engineering Work ({projectsData.length})</div>
              <div className="space-y-2">
                {projectsData.map((p) => {
                  const url = p.githubUrl || p.releaseUrl
                  return (
                    <div key={p.slug} className="p-2.5 rounded-lg border border-slate-800 bg-slate-900/70 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-100">
                          <span className="text-sky-400 mr-1.5">[{p.index}]</span>
                          {p.name}
                        </span>
                        <div className="flex items-center gap-2.5">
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
                <div key={cat.id} className="space-y-1">
                  <div className="text-emerald-400 font-bold">[{cat.index}] {cat.name}</div>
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
            <div className="space-y-2.5 text-xs">
              {experiences.map((exp) => (
                <div key={exp.id} className="p-2.5 rounded-lg border border-slate-800 bg-slate-900/70 space-y-1">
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
              zsh: command not found: <span className="font-bold text-slate-100">{commandLower}</span>. Type{' '}
              <button
                type="button"
                onClick={() => execRef.current('help')}
                className="text-emerald-400 underline cursor-pointer"
              >
                help
              </button>{' '}
              for commands.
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
      executeCommand(inputVal)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length === 0) return
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInputVal(commandHistory[nextIndex] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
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
      const current = inputVal.toLowerCase().trim()
      if (!current) return
      const match = SUPPORTED_COMMANDS.find((c) => c.startsWith(current))
      if (match) setInputVal(match)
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
      {/* ── Floating Terminal Launcher Pill ── */}
      {!isOpen && !isModalActive && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 select-none">
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-2 px-3.5 py-2 rounded-full border border-slate-700/70 bg-slate-950/92 text-slate-100 shadow-xl backdrop-blur-md transition-all duration-200 cursor-pointer hover:border-blue-500/60"
            aria-label="Open interactive command shell (Ctrl+K)"
            title="Open Shell (` or Ctrl+K)"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <TerminalIcon size={13} className="text-sky-400" />
            <span className="font-mono text-xs font-semibold">fayid@shell</span>
            <span className="hidden sm:inline-block font-mono text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700">
              ⌘K
            </span>
          </motion.button>
        </div>
      )}

      {/* ── Sleek High-Contrast Dark Terminal / Command Shell Overlay ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className={`fixed z-50 flex flex-col rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden backdrop-blur-2xl text-slate-200 ${
              isMaximized
                ? 'inset-3 sm:inset-6'
                : 'bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-auto sm:w-[600px] md:w-[660px] h-[510px] max-h-[82vh]'
            }`}
            style={{
              background: 'rgba(10, 15, 28, 0.96)',
              boxShadow: '0 24px 60px -12px rgba(2, 6, 23, 0.65), 0 0 0 1px rgba(148, 163, 184, 0.14)',
            }}
            role="dialog"
            aria-label="Interactive Portfolio Shell"
          >
            {/* Titlebar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900/90 select-none shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-3 h-3 rounded-full bg-rose-500/85 hover:bg-rose-500 cursor-pointer"
                  aria-label="Close"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-3 h-3 rounded-full bg-amber-500/85 hover:bg-amber-500 cursor-pointer"
                  aria-label="Minimize"
                />
                <button
                  type="button"
                  onClick={() => setIsMaximized((p) => !p)}
                  className="w-3 h-3 rounded-full bg-emerald-500/85 hover:bg-emerald-500 cursor-pointer"
                  aria-label="Maximize"
                />
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <TerminalIcon size={12} className="text-sky-400" />
                <span className="text-slate-100 font-semibold">fayid@portfolio</span>
                <span className="hidden xs:inline">~ zsh</span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setEntries([])}
                  className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                  title="Clear output"
                >
                  <Trash2 size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMaximized((p) => !p)}
                  className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                  title="Toggle fullscreen"
                >
                  {isMaximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                  title="Close (Esc)"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              ref={terminalBodyRef}
              className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 font-mono text-xs select-text"
              onClick={() => inputRef.current?.focus()}
            >
              {/* Rich Welcome Card — never looks empty */}
              <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/75 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-100 font-bold">
                    Rahman Fayid PM <span className="text-sky-400 font-normal">// Interactive Portfolio Shell</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Tab autocomplete
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Type a command or click a quick action below to inspect projects, jump to sections, or run simulated security tool demos.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                  {[
                    { label: 'Run AeroGuard Scan', cmd: 'aeroguard --scan' },
                    { label: 'NetDeceive Trap', cmd: 'netdeceive --mitre' },
                    { label: 'Open AeroGuard', cmd: 'open aeroguard' },
                    { label: 'View Internships', cmd: 'experience' },
                    { label: 'View 6 Certs', cmd: 'certs' },
                    { label: 'Open Official CV', cmd: 'cv' },
                  ].map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        execRef.current(item.cmd)
                      }}
                      className="p-2 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-sky-500/50 hover:bg-slate-900 text-left transition-colors cursor-pointer group"
                    >
                      <div className="text-[11px] text-slate-200 font-semibold group-hover:text-sky-300 truncate">
                        {item.label}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">$ {item.cmd}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Command Entries */}
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-2 group">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-emerald-400 font-bold">fayid@shell</span>
                      <span className="text-slate-500">:</span>
                      <span className="text-sky-400">~</span>
                      <span className="text-slate-500">$</span>
                      <span className="text-slate-100 font-semibold">{entry.command}</span>
                    </div>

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

                  <div className="pl-3 border-l-2 border-slate-800 py-0.5">{entry.output}</div>
                </div>
              ))}
            </div>

            {/* Quick Bar */}
            <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-900/70 flex items-center gap-1.5 overflow-x-auto select-none no-scrollbar">
              <span className="text-[10px] font-mono text-slate-500 uppercase shrink-0 mr-1">Quick:</span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-300 border border-slate-800 bg-slate-950/50 hover:border-sky-500/50 hover:text-sky-300 transition-colors shrink-0 cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Clean Input Prompt (Zero default focus ring) */}
            <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/90 flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 font-mono text-xs shrink-0 select-none">
                <span className="text-emerald-400 font-bold">fayid@shell</span>
                <span className="text-slate-500">:</span>
                <span className="text-sky-400">~</span>
                <span className="text-slate-500">$</span>
              </div>

              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="try 'open aeroguard', 'goto experience', or 'help'..."
                className="flex-1 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 font-mono text-xs text-slate-100 placeholder:text-slate-500"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
              />

              <button
                type="button"
                onClick={() => executeCommand(inputVal)}
                className="p-1 rounded text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
                aria-label="Execute command"
              >
                <CornerDownLeft size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
