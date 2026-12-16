export interface ProjectItem {
  id: string
  name: string
  slug: string
  shortDescription: string
  fullDescription: string
  problemAddressed: string
  approach: string
  category: string
  technologies: string[]
  githubUrl: string
  releaseUrl?: string
  isPrivateRepo?: boolean
  featured: boolean
  displayOrder: number
  thumbnail: string
  keyFeatures: string[]
  challenges: string
  whatILearned: string
  year: string
  index: string
}

export const projectsData: ProjectItem[] = [
  {
    id: 'aeroguard',
    name: 'AeroGuard',
    slug: 'aeroguard-wids',
    shortDescription:
      'Python-based Wireless Intrusion Detection & Prevention System (WIDS/WIPS) combining Scapy 802.11 inspection with Scikit-Learn RSSI spatial anomaly profiling.',
    fullDescription:
      'AeroGuard is a Wireless Intrusion Detection and Prevention System built with Python, Scapy, and Scikit-Learn. It monitors 802.11 wireless networks passively, identifies Evil Twin APs via Isolation Forest RSSI anomaly profiling, neutralizes deauthentication floods with targeted countermeasures, and streams live telemetry and forensic PCAP captures to a hardware-accelerated web dashboard.',
    problemAddressed:
      '802.11 wireless networks are broadcast-based and vulnerable to radio-layer spoofing and denial-of-service attacks. Attackers can stand up Evil Twin access points mimicking trusted SSIDs or flood targeted clients with forged deauthentication frames while bypassing traditional wired firewalls.',
    approach:
      'Built a Scapy-driven 802.11 frame engine operating in monitor mode alongside a Scikit-Learn Isolation Forest model trained on RSSI spatial patterns to spot spoofed Access Points. Added targeted client countermeasures, containerized Docker deployment, automated forensic PCAP captures, and a real-time web dashboard for threat telemetry.',
    category: 'Wireless Security',
    technologies: ['Python', 'Scapy', 'Scikit-Learn', 'Docker', 'JavaScript', 'Shell'],
    githubUrl: 'https://github.com/thefayid/AeroGuard-WIDS',
    featured: true,
    displayOrder: 1,
    thumbnail: '/projects/aeroguard.png',
    keyFeatures: [
      'Scapy 802.11 management frame monitoring & deauth flood countermeasures',
      'Scikit-Learn Isolation Forests for RSSI spatial anomaly profiling of Evil Twin APs',
      'Real-time hardware-accelerated web dashboard for live wireless threat telemetry',
      'Automated forensic PCAP capture triggered on anomalous frame detection',
      'Containerized Docker pipeline for portable sensor deployment',
    ],
    challenges:
      'Separating legitimate client roaming and signal attenuation from adversarial RSSI shifts and forged deauth bursts without introducing high latency on the capture thread.',
    whatILearned:
      'Raw 802.11 radiotap header dissection in Scapy, training Isolation Forest anomaly detectors on RF signal features, Linux monitor-mode interface tuning, and streaming telemetry with automated PCAP rotation.',
    year: '2026',
    index: '01',
  },
  {
    id: 'phoenixsec',
    name: 'PhoenixSec',
    slug: 'phoenixsec',
    shortDescription:
      'Autonomous DevSecOps security pipeline combining inter-procedural taint analysis, LSP scanning, sandboxed exploit validation, and self-healing GitHub PR patches.',
    fullDescription:
      'PhoenixSec is an autonomous DevSecOps security pipeline designed to eliminate vulnerability backlog before merge. It integrates static analysis, inter-procedural taint propagation, and real-time LSP scanning directly during development, verifies true positives with sandboxed agentic exploits, and runs an AI self-healing loop that compiles, verifies, and opens patches via GitHub Pull Requests.',
    problemAddressed:
      'Traditional SAST scanners flood engineering teams with false positives late in the release cycle, stalling deployment velocity and letting reachable taint paths slip into production.',
    approach:
      'Architected an end-to-end DevSecOps workflow combining static analysis, inter-procedural taint tracking, and real-time Language Server Protocol (LSP) diagnostics. Findings are routed through sandboxed exploit validation to prune false positives before triggering an automated patch-compile-verify loop that proposes fixes as GitHub PRs.',
    category: 'DevSecOps & AppSec',
    technologies: ['Python', 'TypeScript', 'LSP', 'GitHub Actions', 'PowerShell'],
    githubUrl: 'https://github.com/thefayid/PhoenixSec',
    featured: true,
    displayOrder: 2,
    thumbnail: '/projects/phoenixsec.png',
    keyFeatures: [
      'Static analysis paired with inter-procedural taint propagation across source files',
      'Real-time LSP security feedback directly inside developer editor workflows',
      'Sandboxed agentic exploit verification to filter out non-exploitable false positives',
      'Automated self-healing remediation loop generating verified GitHub Pull Requests',
    ],
    challenges:
      'Ensuring automated vulnerability patches pass build compilation and regression tests reliably without breaking application behavior or introducing side effects.',
    whatILearned:
      'Building inter-procedural taint analyzers, wiring LSP security diagnostics, isolating exploit verification in sandboxes, and automating GitHub PR patch workflows.',
    year: '2026',
    index: '02',
  },
  {
    id: 'netdeceive',
    name: 'NetDeceive',
    slug: 'net-deceive',
    shortDescription:
      'Modular adaptive honeypot network with reactive scanner tarpitting, MITRE ATT&CK log standardization, and LLM-driven threat intelligence reporting.',
    fullDescription:
      'NetDeceive is an adaptive honeypot platform built with Python, Flask, Next.js, Docker, and LLMs. It features an autonomous reactive engine that detects port scanners and applies dynamic tarpitting, maps attacker activity directly against the MITRE ATT&CK framework, emulates realistic interactive environments via LLMs, and auto-generates weekly threat intelligence reports.',
    problemAddressed:
      'Static low-interaction honeypots are quickly fingerprinted by automated scanners and yield shallow telemetry, making it difficult to capture sustained attacker TTPs or actionable threat intelligence.',
    approach:
      'Engineered a containerized honeypot network combining Flask microservices and a Next.js telemetry console. Incoming reconnaissance triggers an adaptive reactive tarpitting engine, while an LLM emulation layer sustains attacker interaction and normalizes captured events into MITRE ATT&CK techniques for weekly reporting.',
    category: 'Deception & Threat Intel',
    technologies: ['Python', 'Flask', 'Next.js', 'Docker', 'MITRE ATT&CK', 'LLMs'],
    githubUrl: 'https://github.com/thefayid/Net-Deceive',
    featured: true,
    displayOrder: 3,
    thumbnail: '/projects/netdeceive.png',
    keyFeatures: [
      'Autonomous reactive engine for real-time scanner fingerprinting and tarpitting',
      'Standardized attacker event logging mapped directly to MITRE ATT&CK tactics',
      'LLM-powered realistic service emulation to capture deeper adversary commands',
      'Automated weekly threat intelligence report generation with Docker isolation',
    ],
    challenges:
      'Containing deceptive LLM responses safely inside isolated Docker boundaries while preserving sub-second interaction realism so attackers do not detect emulation.',
    whatILearned:
      'Network deception architecture, tarpitting mechanics, normalizing raw attacker logs to MITRE ATT&CK schemas, and isolating interactive honeypots in Docker.',
    year: '2026',
    index: '03',
  },
  {
    id: 'neo',
    name: 'NEO — Autonomous Voice-Operated Computer Agent',
    slug: 'neo-autonomous-computer-operator',
    shortDescription:
      'Autonomous multimodal desktop agent featuring background OS automation ("Ghost Hands™") without cursor hijacking and a dual-verified execution engine.',
    fullDescription:
      'NEO is an autonomous voice-operated computer operator powered by multimodal AI. It introduces zero-cursor-hijacking background automation ("Ghost Hands™") paired with a deterministic, dual-verified execution engine across OS and browser workflows, with optional local privacy-first speech and LLM execution.',
    problemAddressed:
      'Conventional GUI agents hijack the user cursor and execute brittle single-shot coordinate clicks that fail whenever window state shifts unexpectedly.',
    approach:
      'Combined multimodal visual grounding with Whisper/Piper voice pipelines and background automation hooks ("Ghost Hands™") that operate without stealing foreground cursor focus, backed by dual-step verification before and after critical actions.',
    category: 'Multimodal AI & Automation',
    technologies: ['Python', 'Gemini API', 'Whisper', 'Ollama', 'Piper'],
    githubUrl: 'https://github.com/thefayid/NEO-Autonomous-Computer-Operator-Voice-AI',
    featured: true,
    displayOrder: 4,
    thumbnail: '/projects/neo.png',
    keyFeatures: [
      'Zero-cursor-hijacking background automation ("Ghost Hands™")',
      'Deterministic, dual-verified execution engine across desktop and browser flows',
      'Real-time speech pipeline using Whisper STT and Piper voice synthesis',
      'Optional offline, privacy-first inference path powered by local Ollama models',
    ],
    challenges:
      'Executing background window and browser tasks deterministically while verifying post-action UI state changes without interfering with active user input.',
    whatILearned:
      'Multimodal UI grounding, background OS/browser automation APIs, low-latency streaming audio pipelines, and hybrid cloud/local LLM orchestration.',
    year: '2026',
    index: '04',
  },
  {
    id: 'pantherpos',
    name: 'PantherPOS',
    slug: 'pantherpos',
    shortDescription:
      'Offline-first AI-integrated billing and inventory POS platform built with TypeScript, Electron, and Capacitor. (Private source; public OTA releases available).',
    fullDescription:
      'PantherPOS is an offline-first Point of Sale system engineered with TypeScript, Vite, Electron, and Capacitor. It simplifies retail billing, real-time inventory tracking, barcode scanner workflows, and AI-powered business intelligence reporting completely independent of internet uptime.',
    problemAddressed:
      'Retail checkout counters cannot afford outages caused by unreliable internet connectivity or cloud API downtime during peak billing hours.',
    approach:
      'Built an offline-first local database core packaged cross-platform via Electron and Capacitor, maintaining zero-latency billing and inventory updates locally alongside AI-assisted sales analytics and OTA release distribution.',
    category: 'Offline-First Systems & AI',
    technologies: ['TypeScript', 'Vite', 'Electron', 'Capacitor', 'AI Analytics'],
    githubUrl: '',
    releaseUrl: 'https://github.com/thefayid/PantherPOS-Releases',
    isPrivateRepo: true,
    featured: true,
    displayOrder: 5,
    thumbnail: '/projects/pantherpos.png',
    keyFeatures: [
      'Offline-first transaction billing, barcode lookup, and receipt printing',
      'Real-time inventory control and AI-powered business intelligence reporting',
      'Cross-platform packaging for desktop (Electron) and mobile (Capacitor)',
      'Automated over-the-air (OTA) build distribution via PantherPOS-Releases',
    ],
    challenges:
      'Guaranteeing transactional integrity and sub-10ms barcode SKU search completely offline across desktop and mobile targets.',
    whatILearned:
      'Local-first database engineering, multi-target Electron + Capacitor packaging, and shipping signed OTA release pipelines.',
    year: '2026',
    index: '05',
  },
]

export function getAllProjects(): ProjectItem[] {
  return [...projectsData].sort((a, b) => a.displayOrder - b.displayOrder)
}

export function getFeaturedProjects(): ProjectItem[] {
  return getAllProjects().filter((p) => p.featured)
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  if (!slug) return undefined
  const clean = slug.toLowerCase().trim().replace(/^#\/?/, '').replace(/^project[=/]/, '')
  return projectsData.find(
    (p) =>
      p.slug.toLowerCase() === clean ||
      p.id.toLowerCase() === clean ||
      clean.includes(p.slug.toLowerCase()) ||
      clean.includes(p.id.toLowerCase())
  )
}

export function getProjectsByCategory(category: string): ProjectItem[] {
  return getAllProjects().filter((p) => p.category.toLowerCase() === category.toLowerCase())
}

export function getAdjacentProjects(currentSlug: string): {
  prev: ProjectItem
  next: ProjectItem
} {
  const all = getAllProjects()
  const currentIndex = all.findIndex((p) => p.slug === currentSlug || p.id === currentSlug)
  const safeIndex = currentIndex === -1 ? 0 : currentIndex

  const prevIndex = (safeIndex - 1 + all.length) % all.length
  const nextIndex = (safeIndex + 1) % all.length

  return {
    prev: all[prevIndex]!,
    next: all[nextIndex]!,
  }
}
