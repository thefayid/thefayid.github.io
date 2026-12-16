export type CredentialCategory =
  | 'certification'
  | 'course'
  | 'achievement'
  | 'conference'
  | 'hackathon'

export interface CredentialItem {
  id: string
  type: CredentialCategory
  title: string
  issuer: string
  issueDate: string
  credentialId?: string
  verificationUrl?: string
  previewImage?: string
  description?: string
  skills?: string[]
  location?: string
  isPlaceholder?: boolean
}

export const credentialsData: CredentialItem[] = [
  // ── Verified Courses & Industry Certifications (from CV) ──
  {
    id: 'cert-ceh-linkedin',
    type: 'certification',
    title: 'Certified Ethical Hacker (Learning Path)',
    issuer: 'Pearson / LinkedIn Learning',
    issueDate: '2025',
    description:
      'Structured ethical hacking curriculum covering reconnaissance, scanning, enumeration, web exploitation, and defensive hardening methodologies.',
    skills: ['Ethical Hacking', 'Reconnaissance', 'Vulnerability Analysis'],
  },
  {
    id: 'cert-ibm-essentials',
    type: 'certification',
    title: 'IBM Cybersecurity Essentials',
    issuer: 'Coursera / IBM',
    issueDate: '2025',
    description:
      'Foundational IBM security operations training covering threat actors, cryptography fundamentals, SIEM concepts, and incident response lifecycles.',
    skills: ['Security Operations', 'Threat Vectors', 'Incident Response'],
  },
  {
    id: 'cert-ehe-eccouncil',
    type: 'certification',
    title: 'Ethical Hacking Essentials (EHE)',
    issuer: 'EC-Council',
    issueDate: '2025',
    description:
      'EC-Council essentials credential validating core ethical hacking concepts, attack surface enumeration, and network defense controls.',
    skills: ['EC-Council EHE', 'Network Security', 'Enumeration'],
  },
  {
    id: 'cert-cyber-foundations',
    type: 'certification',
    title: 'Cybersecurity Foundations',
    issuer: 'LinkedIn Learning',
    issueDate: '2024',
    description:
      'Core security principles encompassing access control, risk assessment, network defense layers, and security governance.',
    skills: ['Security Architecture', 'Risk Assessment', 'Defense-in-Depth'],
  },
  {
    id: 'cert-packet-tracer',
    type: 'certification',
    title: 'Configure Networks with Packet Tracer',
    issuer: 'LinkedIn Learning',
    issueDate: '2024',
    description:
      'Practical network topology configuration, VLAN segmentation, routing verification, and packet-flow troubleshooting.',
    skills: ['Packet Tracer', 'Routing & Switching', 'VLANs'],
  },
  {
    id: 'cert-java-coursera',
    type: 'certification',
    title: 'Java Programming',
    issuer: 'Coursera',
    issueDate: '2024',
    description:
      'Object-oriented software engineering, data structures, and application development fundamentals in Java.',
    skills: ['Java', 'OOP', 'Data Structures'],
  },

  // ── Conference & Community Engagements ──
  {
    id: 'conf-cocon-2024',
    type: 'conference',
    title: 'cOcOn International Cybersecurity Conference',
    issuer: 'Kerala Police & ISRA',
    issueDate: '2024',
    location: 'Kochi, Kerala',
    description:
      'Participated in Kerala’s premier international cybersecurity and hacking conference, gaining exposure to threat intelligence, defensive architectures, and infosec research.',
    skills: ['Threat Intelligence', 'Defensive Architecture', 'Infosec Research'],
    verificationUrl: 'https://cocon.org',
  },
  {
    id: 'conf-summit-future',
    type: 'conference',
    title: 'Summit of the Future — Volunteer Operations',
    issuer: 'Summit Organizing Committee',
    issueDate: '2024 & 2025',
    location: 'Kochi, Kerala',
    description:
      'Volunteered across consecutive editions contributing to event coordination, participant technical support, and on-ground execution.',
    skills: ['Event Coordination', 'Operations Execution'],
  },

  // ── Competitions & Academic Milestones ──
  {
    id: 'hack-college-ctf',
    type: 'hackathon',
    title: 'College-Level Capture The Flag (CTF) Competition',
    issuer: 'Cybersecurity Competition',
    issueDate: '2025',
    location: 'Ernakulam, Kerala',
    description:
      'Competed in timed hands-on CTF challenges covering web vulnerabilities, packet forensics, Linux privilege escalation, and reverse engineering.',
    skills: ['CTF', 'Web Security', 'Packet Forensics'],
  },
  {
    id: 'achieve-bca-cyber',
    type: 'achievement',
    title: 'BCA — Cyber Security Specialization',
    issuer: 'Jain Deemed-To-Be University, Ernakulam',
    issueDate: '2024 — 2027',
    location: 'Kochi, Kerala',
    description:
      'Undergraduate cybersecurity candidate specializing in SOC operations, network defense, digital forensics, and Python/TypeScript security engineering.',
    skills: ['Computer Networks', 'SOC Operations', 'Python & TypeScript', 'Digital Forensics'],
  },
]

export function getCredentialsByType(type: CredentialCategory | 'all'): CredentialItem[] {
  if (type === 'all') return credentialsData
  return credentialsData.filter((item) => item.type === type)
}

export function getCertificationsCount(): {
  certifications: number
  conferences: number
  hackathons: number
  courses: number
  total: number
} {
  return {
    certifications: credentialsData.filter((c) => c.type === 'certification').length,
    conferences: credentialsData.filter((c) => c.type === 'conference').length,
    hackathons: credentialsData.filter((c) => c.type === 'hackathon').length,
    courses: credentialsData.filter((c) => c.type === 'course').length,
    total: credentialsData.length,
  }
}
