export type LabPlatform = 'Hack The Box' | 'TryHackMe' | 'CYLAB Academy'

export type LabDifficulty = 'Fundamental' | 'Easy' | 'Medium' | 'Hard'

export type LabStatus = 'Completed' | 'In Progress' | 'Active Lab' | 'Practice'

export interface SecurityLabItem {
  id: string
  title: string
  platform: LabPlatform
  category: string
  difficulty: LabDifficulty
  status: LabStatus
  description: string
  skillsLearned: string[]
  technologies: string[]
  writeupUrl?: string
  date?: string
  isPlaceholder?: boolean
}

export interface PlatformMetadata {
  id: LabPlatform
  name: string
  shortCode: string
  description: string
  focus: string
  accentColor: string
}

export const platformMetadata: Record<LabPlatform, PlatformMetadata> = {
  'Hack The Box': {
    id: 'Hack The Box',
    name: 'Hack The Box',
    shortCode: 'HTB',
    description: 'Practical penetration testing labs, machine enumeration, and vulnerability dissection in virtual environments.',
    focus: 'Machine Exploitation & Privilege Escalation',
    accentColor: '#10B981',
  },
  'TryHackMe': {
    id: 'TryHackMe',
    name: 'TryHackMe',
    shortCode: 'THM',
    description: 'Guided cybersecurity rooms, defensive SOC challenges, network security paths, and Web OWASP labs.',
    focus: 'SOC Defense & Network Analysis',
    accentColor: '#EF4444',
  },
  'CYLAB Academy': {
    id: 'CYLAB Academy',
    name: 'CYLAB Academy',
    shortCode: 'CYLAB',
    description: 'Academic cybersecurity drills, structured protocol analysis, digital forensics, and systems hardening exercises.',
    focus: 'Forensics & Systems Hardening',
    accentColor: '#06B6D4',
  },
}

const WRITEUPS_REPO = 'https://github.com/thefayid/Fayid-Writeups-'
const THM_WRITEUPS = 'https://github.com/thefayid/Fayid-Writeups-/tree/main/writeups/TryHackMe'

export const securityLabsData: SecurityLabItem[] = [
  {
    id: 'lab-htb-linux-privesc',
    title: 'Linux Fundamentals & Privilege Escalation',
    platform: 'Hack The Box',
    category: 'Systems & PrivEsc',
    difficulty: 'Easy',
    status: 'Completed',
    description:
      'Hands-on lab auditing Linux file permissions, SUID binaries, cron job misconfigurations, and privilege escalation vectors.',
    skillsLearned: [
      'SUID binary auditing',
      'Linux capability enumeration',
      'Sudo privilege analysis',
      'Cron job inspection',
    ],
    technologies: ['Linux', 'Bash', 'LinPEAS', 'GTFOBins'],
    writeupUrl: WRITEUPS_REPO,
    date: '2025',
    isPlaceholder: false,
  },
  {
    id: 'lab-thm-network-traffic',
    title: 'Network Traffic Analysis & PCAP Forensics',
    platform: 'TryHackMe',
    category: 'Network Security',
    difficulty: 'Fundamental',
    status: 'Completed',
    description:
      'Capturing and dissecting suspicious traffic streams, protocol anomalies, TCP handshake flows, and DNS tunnelling traces.',
    skillsLearned: [
      'Packet stream reconstruction',
      'Wireshark display filters',
      'DNS tunnelling inspection',
      'TCP handshake verification',
    ],
    technologies: ['Wireshark', 'TCP/IP', 'TShark', 'NetworkMiner'],
    writeupUrl: THM_WRITEUPS,
    date: '2025',
    isPlaceholder: false,
  },
  {
    id: 'lab-thm-web-owasp',
    title: 'Web Application Security & OWASP Vectors',
    platform: 'TryHackMe',
    category: 'Web Security',
    difficulty: 'Easy',
    status: 'Completed',
    description:
      'Controlled exploitation and defense analysis covering SQL injection, cross-site scripting (XSS), and IDOR vulnerabilities.',
    skillsLearned: [
      'OWASP Top 10 methodology',
      'Burp Suite request interception',
      'SQL injection verification',
      'Session token analysis',
    ],
    technologies: ['Burp Suite', 'SQLMap', 'Kali Linux', 'Python'],
    writeupUrl: THM_WRITEUPS,
    date: '2025',
    isPlaceholder: false,
  },
  {
    id: 'lab-cylab-digital-forensics',
    title: 'Digital Evidence & Artifact Analysis',
    platform: 'CYLAB Academy',
    category: 'Digital Forensics',
    difficulty: 'Medium',
    status: 'Completed',
    description:
      'Structured laboratory analyzing disk images, file system metadata, chain of custody procedures, and timeline reconstruction.',
    skillsLearned: [
      'Forensic disk imaging',
      'Timeline reconstruction',
      'Evidence integrity hashing',
      'Investigative reporting',
    ],
    technologies: ['Autopsy', 'FTK Imager', 'Sleuth Kit', 'SHA-256'],
    date: '2025',
    isPlaceholder: false,
  },
  {
    id: 'lab-htb-network-scanning',
    title: 'Host Enumeration & Service Auditing',
    platform: 'Hack The Box',
    category: 'Reconnaissance',
    difficulty: 'Fundamental',
    status: 'Completed',
    description:
      'Network discovery, open port enumeration, service banner verification, and NSE script scanning in isolated subnets.',
    skillsLearned: [
      'Nmap scan tuning & timing',
      'Service banner inspection',
      'NSE script automation',
      'Attack surface mapping',
    ],
    technologies: ['Nmap', 'Netcat', 'Kali Linux', 'Bash'],
    writeupUrl: WRITEUPS_REPO,
    date: '2025',
    isPlaceholder: false,
  },
  {
    id: 'lab-thm-siem-elk',
    title: 'SOC & SIEM Telemetry with ELK & Security Onion',
    platform: 'TryHackMe',
    category: 'SOC & Telemetry',
    difficulty: 'Medium',
    status: 'Completed',
    description:
      'Building SIEM correlation rules to surface brute-force bursts, credential stuffing, and DNS tunnelling across ingested logs.',
    skillsLearned: [
      'SIEM correlation rule authoring',
      'KQL (Kibana Query Language)',
      'Sigma & YARA rule matching',
      'Alert triage & escalation',
    ],
    technologies: ['ELK Stack', 'Security Onion', 'Wazuh', 'Sigma'],
    writeupUrl: THM_WRITEUPS,
    date: '2026',
    isPlaceholder: false,
  },
  {
    id: 'lab-cylab-wireless-defense',
    title: '802.11 Wireless Protocol & Evil Twin Defense',
    platform: 'CYLAB Academy',
    category: 'Wireless Defense',
    difficulty: 'Medium',
    status: 'Active Lab',
    description:
      'Laboratory analysis of 802.11 management frames, detecting spoofed access points via RSSI anomalies and neutralizing deauth storms.',
    skillsLearned: [
      '802.11 frame inspection',
      'Monitor mode capture',
      'RSSI anomaly profiling',
      'Deauthentication detection',
    ],
    technologies: ['Scapy', 'Aircrack-ng', 'Wireshark', 'Scikit-Learn'],
    writeupUrl: 'https://github.com/thefayid/AeroGuard-WIDS',
    date: '2026',
    isPlaceholder: false,
  },
]

export function getAllLabs(): SecurityLabItem[] {
  return securityLabsData
}

export function getLabsByPlatform(platform: LabPlatform | 'all'): SecurityLabItem[] {
  if (platform === 'all') return securityLabsData
  return securityLabsData.filter((lab) => lab.platform === platform)
}

export function getPlatformStats() {
  const total = securityLabsData.filter((l) => !l.isPlaceholder).length
  const completed = securityLabsData.filter((l) => l.status === 'Completed' && !l.isPlaceholder).length
  const inProgress = securityLabsData.filter(
    (l) => (l.status === 'In Progress' || l.status === 'Active Lab') && !l.isPlaceholder
  ).length

  return {
    totalActiveEntries: total,
    completed,
    inProgress,
    platformsCount: 3,
  }
}
