export const siteConfig = {
  name: 'Rahman Fayid PM',
  alias: 'Fayid',
  brand: 'FAYID',
  role: 'Cybersecurity & Systems',
  focus: 'SOC · Network Security · AppSec',
  headline: {
    line1: 'Defensive security.',
    line2: 'Engineered from the packet up.',
  },
  introduction:
    'BCA Cyber Security student (2024–2027) at Jain University, Kochi. Building wireless intrusion prevention systems, adaptive honeypots, and DevSecOps security pipelines.',
  tagline: 'Defensive security engineered from the packet level up.',
  email: 'rahmanfayidpm@gmail.com',
  phone: '+91-9778012374',
  location: 'Ernakulam, Kerala, India',
  availability: 'Open to Cybersecurity & Networking roles',
  resumeUrl: './Rahman_Fayid_PM_CV.pdf',
  year: new Date().getFullYear(),
} as const

export interface NavLink {
  id: string
  label: string
  href: string
}

export const navLinks: readonly NavLink[] = [
  { id: 'home',       label: 'Home',       href: '#home' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects',   label: 'Projects',   href: '#projects' },
  { id: 'skills',     label: 'Skills',     href: '#skills' },
  { id: 'labs',       label: 'Labs',       href: '#labs' },
  { id: 'about',      label: 'About',      href: '#about' },
  { id: 'contact',    label: 'Contact',    href: '#contact' },
] as const

export interface SocialLink {
  label: string
  href: string
  handle?: string
}

export const socialLinks: readonly SocialLink[] = [
  { label: 'GitHub',    href: 'https://github.com/thefayid',                     handle: '@thefayid' },
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/rahmanfayid/',        handle: 'in/rahmanfayid' },
  { label: 'Instagram', href: 'https://www.instagram.com/fayid.7/',              handle: '@fayid.7' },
] as const

export interface TechnicalFact {
  id: string
  number: string
  title: string
  description: string
  tag: string
}

export const technicalFacts: TechnicalFact[] = [
  {
    id: 'fact-1',
    number: '01',
    title: 'Hands-on Labs & Writeups',
    description:
      'Active practitioner on Hack The Box and TryHackMe with documented walkthroughs on GitHub, prioritizing PCAP dissection and root-cause analysis.',
    tag: 'HTB / THM',
  },
  {
    id: 'fact-2',
    number: '02',
    title: 'Python & TypeScript Tooling',
    description:
      'Replacing repetitive manual checks with deterministic scripts—from Scapy 802.11 monitors to inter-procedural SAST taint pipelines.',
    tag: 'Python · TS',
  },
  {
    id: 'fact-3',
    number: '03',
    title: 'Blue Team & Cyber Forensics',
    description:
      'Field experience spanning custom ELK/Security Onion correlation rules, APT attack simulation, and Kerala Police digital evidence analysis.',
    tag: 'SOC & OSINT',
  },
  {
    id: 'fact-4',
    number: '04',
    title: 'Applied AI for Defense',
    description:
      'Using Scikit-Learn Isolation Forests for RSSI wireless anomaly profiling and sandboxed LLMs for adaptive honeypot emulation.',
    tag: 'ML & Deception',
  },
]

export const aboutBio = {
  education: 'BCA — Cyber Security (2024 – 2027)',
  degree: 'Bachelor of Computer Applications',
  specialization: 'Cyber Security',
  university: 'Jain Deemed-To-Be University, Kochi',
  status: 'Seeking Cybersecurity & Networking Roles',
  platforms: ['Hack The Box', 'TryHackMe'],
  passions: ['SOC Operations', 'Wireless Defense', 'DevSecOps', 'Python & TypeScript'],
  coreAreas: [
    { label: 'SOC & Threat Detection', desc: 'ELK Stack, Security Onion, Wazuh, Sigma & YARA rules' },
    { label: 'Wireless Defense (WIDS/WIPS)', desc: 'Scapy 802.11 inspection & Isolation Forest RSSI profiling' },
    { label: 'DevSecOps & AppSec', desc: 'Taint propagation, LSP scanning & automated PR remediation' },
    { label: 'Deception & Honeypots', desc: 'Scanner tarpitting & MITRE ATT&CK event standardization' },
    { label: 'Digital Forensics & OSINT', desc: 'Case review, artifact documentation & traffic tracing' },
    { label: 'Applied AI Systems', desc: 'Multimodal automation & LLM-driven threat intelligence' },
  ],
}

import { projectsData } from './projects'

export { projectsData, getAllProjects, getFeaturedProjects, getProjectBySlug, getProjectsByCategory } from './projects'
export type { ProjectItem } from './projects'

export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  tags: string[]
  year: string
  href: string
  featured: boolean
}

export const projects: Project[] = projectsData.map((p) => ({
  id: p.id,
  index: p.index,
  title: p.name,
  subtitle: p.shortDescription,
  tags: p.technologies,
  year: p.year,
  href: p.githubUrl || p.releaseUrl || 'https://github.com/thefayid',
  featured: p.featured,
}))

export interface Experience {
  id: string
  period: string
  year: string
  role: string
  company: string
  type: 'Internship'
  location: string
  category: string
  description: string
  exposure: string[]
  technologies: string[]
  tags: string[]
  achievements?: string[]
}

export interface Activity {
  id: string
  title: string
  role: string
  period: string
  year: string
  category: 'Hackathon' | 'Conference' | 'Volunteering'
  description: string
  tags: string[]
  location?: string
  highlights?: string[]
}

export const experiences: Experience[] = [
  {
    id: 'exp-elevance',
    role: 'Cybersecurity Intern — Blue Team / SOC',
    company: 'Elevance Skills',
    type: 'Internship',
    period: 'Summer 2026',
    year: '2026',
    location: 'Remote / Practical Lab',
    category: 'SOC & SIEM Engineering',
    description:
      'Designed custom ELK / Security Onion SIEM dashboards and correlation rules while simulating and responding end-to-end to multi-stage APT scenarios.',
    exposure: [
      'Designed a custom SIEM dashboard (ELK / Security Onion)',
      'Wrote correlation rules for brute-force, credential stuffing & DNS tunnelling detection',
      'Simulated & responded to a multi-stage APT attack across Red Team, Blue Team & CTI phases',
      'Produced formal incident investigation and shift handover reports',
    ],
    technologies: [
      'ELK Stack',
      'Security Onion',
      'Wazuh',
      'Sigma',
      'Kibana',
      'DNS Analysis',
    ],
    tags: [
      'Blue Team',
      'SOC Operations',
      'SIEM Correlation',
      'Incident Response',
      'Threat Intelligence',
    ],
  },
  {
    id: 'exp-cyber-police',
    role: 'Cybersecurity Intern — Cyber Crime Police Station',
    company: 'Kerala Police (Kasaragod)',
    type: 'Internship',
    period: '22 July – 4 August 2026',
    year: '2026',
    location: 'Kasaragod, Kerala',
    category: 'Digital Forensics & Investigation',
    description:
      'Assisted police officers with cybercrime case review, technical evidence analysis, formal case documentation, and OSINT investigation workflows.',
    exposure: [
      'Assisted officers with cybercrime case review and technical analysis of digital evidence',
      'Applied OSINT and investigative tracing techniques to support ongoing cyber crime cases',
      'Prepared structured case documentation under police supervision',
      'Observed chain-of-custody handling and forensic triage fundamentals',
    ],
    technologies: [
      'Digital Forensics',
      'OSINT',
      'Evidence Analysis',
      'Case Documentation',
      'Chain of Custody',
    ],
    tags: [
      'Kerala Police',
      'Digital Forensics',
      'OSINT',
      'Case Investigation',
    ],
  },
]

export const activities: Activity[] = [
  {
    id: 'act-ctf',
    title: 'College-Level Capture The Flag (CTF)',
    role: 'Competitor',
    period: '2025',
    year: '2025',
    category: 'Hackathon',
    description:
      'Competed in an inter-collegiate cybersecurity CTF challenge spanning web exploitation, forensics, cryptography, and network traffic analysis.',
    tags: ['CTF', 'Web Exploitation', 'Forensics', 'Traffic Analysis'],
    location: 'Ernakulam, Kerala',
  },
  {
    id: 'act-summit',
    title: 'Summit of the Future',
    role: 'Volunteer',
    period: '2024 & 2025',
    year: '2025',
    category: 'Volunteering',
    description:
      'Contributed to event coordination, technical execution, and participant operations across consecutive editions of the Summit of the Future.',
    tags: ['Event Coordination', 'Operations', 'Execution'],
    location: 'Kochi, Kerala',
  },
  {
    id: 'act-cocon',
    title: 'cOcOn International Cybersecurity Conference',
    role: 'Conference Participant',
    period: '2024',
    year: '2024',
    category: 'Conference',
    description:
      'Participated in Kerala’s premier international cybersecurity and hacking conference hosted by Kerala Police, exploring defensive architecture and active threat briefings.',
    tags: ['Cyber Security', 'cOcOn', 'Threat Intelligence', 'Kerala Police'],
    location: 'Kochi, Kerala',
  },
]

export interface LabItem {
  id: string
  title: string
  category: string
  date: string
  summary: string
  status: 'Live' | 'Beta' | 'Experiment'
  tags: string[]
  link?: string
}

export const labExperiments: LabItem[] = [
  {
    id: 'lab-1',
    title: '802.11 Frame & RSSI Anomaly Detector',
    category: 'Wireless Defense',
    date: '2026',
    summary: 'Scapy packet engine + Scikit-Learn Isolation Forest profiling RSSI patterns to catch Evil Twins and deauth floods.',
    status: 'Live',
    tags: ['Python', 'Scapy', 'Scikit-Learn'],
    link: 'https://github.com/thefayid/AeroGuard-WIDS',
  },
  {
    id: 'lab-2',
    title: 'Adaptive Honeypot & Tarpit Matrix',
    category: 'Deception & Threat Intel',
    date: '2026',
    summary: 'Reactive scanner tarpitting mapped to MITRE ATT&CK with LLM-emulated interactive decoy environments.',
    status: 'Live',
    tags: ['Flask', 'Docker', 'MITRE ATT&CK'],
    link: 'https://github.com/thefayid/Net-Deceive',
  },
  {
    id: 'lab-3',
    title: 'DevSecOps Taint & Self-Healing Harness',
    category: 'Security Automation',
    date: '2026',
    summary: 'Inter-procedural taint tracking + sandboxed exploit verification loop proposing verified GitHub PR fixes.',
    status: 'Beta',
    tags: ['DevSecOps', 'LSP', 'Python'],
    link: 'https://github.com/thefayid/PhoenixSec',
  },
]
