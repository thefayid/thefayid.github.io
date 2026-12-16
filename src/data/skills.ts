export interface SkillItem {
  id: string
  name: string
  categoryId: 'security' | 'networking' | 'systems' | 'development' | 'tools'
  context: string
  applications: string[]
  relatedSkillIds: string[]
  iconName?: string
}

export interface SkillCategory {
  id: 'security' | 'networking' | 'systems' | 'development' | 'tools'
  name: string
  index: string
  tagline: string
  accentColor: string
  icon: string
  skills: SkillItem[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'security',
    name: 'Security & Pentesting',
    index: '01',
    tagline: 'SOC operations, SIEM correlation, ethical hacking & threat detection',
    accentColor: '#3B82F6',
    icon: 'Shield',
    skills: [
      {
        id: 'threat-detection',
        name: 'SOC & Threat Detection',
        categoryId: 'security',
        context:
          'Writing SIEM correlation rules, triage playbooks, and Sigma/YARA signatures to surface brute-force, credential stuffing, and DNS tunnelling.',
        applications: ['Correlation rules', 'APT response', 'Sigma & YARA'],
        relatedSkillIds: ['elasticsearch', 'security-onion', 'wazuh', 'wireshark'],
      },
      {
        id: 'web-security',
        name: 'OWASP Top 10 & Web AppSec',
        categoryId: 'security',
        context:
          'Identifying and testing web application flaws including injection, XSS, IDOR, broken authentication, and security misconfigurations.',
        applications: ['OWASP Top 10', 'Auth review', 'Burp interception'],
        relatedSkillIds: ['burp-suite', 'kali-linux', 'typescript'],
      },
      {
        id: 'vulnerability-assessment',
        name: 'Vulnerability Assessment',
        categoryId: 'security',
        context:
          'Systematic discovery of exposed services, host misconfigurations, and static taint paths across source code and network hosts.',
        applications: ['Host audits', 'SAST taint analysis', 'Attack surface mapping'],
        relatedSkillIds: ['nmap', 'metasploit', 'python'],
      },
      {
        id: 'wireless-security',
        name: '802.11 Wireless Security',
        categoryId: 'security',
        context:
          'Packet-level wireless intrusion detection and prevention (AeroGuard), profiling RSSI anomalies and mitigating deauthentication storms.',
        applications: ['Evil Twin detection', 'Deauth defense', 'PCAP capture'],
        relatedSkillIds: ['python', 'wireshark', 'tcp-ip'],
      },
      {
        id: 'digital-forensics',
        name: 'Digital Forensics & OSINT',
        categoryId: 'security',
        context:
          'Hands-on case file review, evidence handling, timeline reconstruction, and OSINT tracing developed during Kerala Police Cyber Crime internship.',
        applications: ['Evidence analysis', 'OSINT tracing', 'Case documentation'],
        relatedSkillIds: ['wireshark', 'linux', 'threat-detection'],
      },
    ],
  },
  {
    id: 'networking',
    name: 'Networking',
    index: '02',
    tagline: 'Protocol inspection, traffic dissection & Packet Tracer topologies',
    accentColor: '#06B6D4',
    icon: 'Network',
    skills: [
      {
        id: 'tcp-ip',
        name: 'TCP/IP & 802.11',
        categoryId: 'networking',
        context:
          'Inspecting packet framing, TCP three-way handshakes, 802.11 management frames, routing behavior, and transport reliability.',
        applications: ['Handshake analysis', 'Frame dissection', 'Packet Tracer'],
        relatedSkillIds: ['network-traffic-analysis', 'wireshark', 'wireless-security'],
      },
      {
        id: 'network-fundamentals',
        name: 'Routing, Switching & VLANs',
        categoryId: 'networking',
        context:
          'Subnetting, VLAN configuration, switching topologies, OSI layer troubleshooting, and Packet Tracer network engineering.',
        applications: ['Subnetting', 'VLAN topologies', 'OSI diagnostics'],
        relatedSkillIds: ['tcp-ip', 'dns', 'networking-troubleshooting'],
      },
      {
        id: 'network-traffic-analysis',
        name: 'Network Traffic & PCAP Analysis',
        categoryId: 'networking',
        context:
          'Deep packet capture dissection in Wireshark/TShark to uncover DNS tunnelling, C2 beaconing, and scanning patterns.',
        applications: ['PCAP triage', 'Protocol decoding', 'Anomaly detection'],
        relatedSkillIds: ['wireshark', 'tcp-ip', 'threat-detection'],
      },
      {
        id: 'dns',
        name: 'DNS & Tunnelling Detection',
        categoryId: 'networking',
        context:
          'Analyzing DNS resolution hierarchies, record structures, and high-entropy query patterns indicative of covert exfiltration.',
        applications: ['DNS tunnelling rules', 'Zone analysis', 'Resolution debug'],
        relatedSkillIds: ['network-fundamentals', 'wireshark', 'security-onion'],
      },
      {
        id: 'networking-troubleshooting',
        name: 'Network Troubleshooting',
        categoryId: 'networking',
        context:
          'Isolating packet drops, routing misconfigurations, interface monitor-mode failures, and firewall policy blocks.',
        applications: ['Connectivity triage', 'Firewall audit', 'Routing fixes'],
        relatedSkillIds: ['network-fundamentals', 'tcp-ip', 'linux'],
      },
    ],
  },
  {
    id: 'systems',
    name: 'Systems & DevSecOps',
    index: '03',
    tagline: 'Linux administration, Kali environments, Docker & CI/CD guardrails',
    accentColor: '#10B981',
    icon: 'Terminal',
    skills: [
      {
        id: 'linux',
        name: 'Linux & Kali Linux',
        categoryId: 'systems',
        context:
          'Primary operating environment for pentesting workflows, process auditing, privilege hardening, and raw interface capture.',
        applications: ['Security tooling', 'Service hardening', 'Privilege auditing'],
        relatedSkillIds: ['kali-linux', 'bash', 'docker'],
      },
      {
        id: 'kali-linux',
        name: 'Kali Linux & Toolchains',
        categoryId: 'systems',
        context:
          'Daily-driver offensive/defensive lab distribution for Nmap, Burp Suite, Metasploit, Aircrack-ng, and Wireshark assessments.',
        applications: ['Penetration labs', 'Packet capture', 'Exploit verification'],
        relatedSkillIds: ['nmap', 'burp-suite', 'metasploit'],
      },
      {
        id: 'docker',
        name: 'Docker & CI/CD (GitHub Actions)',
        categoryId: 'systems',
        context:
          'Containerizing isolated security sensors (AeroGuard), adaptive honeypots (NetDeceive), and automated DevSecOps GitHub Actions checks.',
        applications: ['Container isolation', 'GitHub Actions', 'Reproducible builds'],
        relatedSkillIds: ['linux', 'git', 'threat-detection'],
      },
      {
        id: 'bash',
        name: 'Bash & PowerShell',
        categoryId: 'systems',
        context:
          'Shell automation for log extraction, host baseline verification, container orchestration, and multi-runtime DevSecOps wrappers.',
        applications: ['Shell scripting', 'Log parsing', 'CI automation'],
        relatedSkillIds: ['linux', 'docker', 'python'],
      },
    ],
  },
  {
    id: 'development',
    name: 'Programming & Scripting',
    index: '04',
    tagline: 'Security engineering across Python, TypeScript, SQL, C & Java',
    accentColor: '#8B5CF6',
    icon: 'Code2',
    skills: [
      {
        id: 'python',
        name: 'Python (Scapy, Flask, Scikit-Learn)',
        categoryId: 'development',
        context:
          'Core language powering AeroGuard WIDS/WIPS, PhoenixSec SAST taint checks, NetDeceive honeypot APIs, and NEO voice automation.',
        applications: ['Packet engines', 'Flask APIs', 'ML anomaly detection'],
        relatedSkillIds: ['wireless-security', 'docker', 'typescript'],
      },
      {
        id: 'typescript',
        name: 'TypeScript & Next.js',
        categoryId: 'development',
        context:
          'Type-safe dashboards, NetDeceive telemetry UI, PantherPOS local-first apps, and PhoenixSec LSP security tooling.',
        applications: ['Next.js dashboards', 'Electron apps', 'LSP tooling'],
        relatedSkillIds: ['docker', 'python', 'web-security'],
      },
      {
        id: 'sql',
        name: 'SQL & Relational Stores',
        categoryId: 'development',
        context:
          'Structured queries, local-first database indexing, parameterized query auditing, and SQL injection defense.',
        applications: ['Query modeling', 'SQLi mitigation', 'Telemetry storage'],
        relatedSkillIds: ['web-security', 'python', 'java-c'],
      },
      {
        id: 'java-c',
        name: 'Java & C',
        categoryId: 'development',
        context:
          'Academic and systems foundation in memory-level mechanics, object-oriented design (Coursera Java), and low-level debugging.',
        applications: ['OOP systems', 'Memory safety', 'Core algorithms'],
        relatedSkillIds: ['python', 'vulnerability-assessment'],
      },
      {
        id: 'git',
        name: 'Git & Automated PR Workflows',
        categoryId: 'development',
        context:
          'Distributed version control, branch isolation, and automated Pull Request remediation pipelines.',
        applications: ['Version control', 'PR automation', 'Release tagging'],
        relatedSkillIds: ['docker', 'typescript', 'python'],
      },
    ],
  },
  {
    id: 'tools',
    name: 'SOC & Security Tools',
    index: '05',
    tagline: 'SIEM dashboards, deception feeds, YARA/Sigma rules & pentest suites',
    accentColor: '#F59E0B',
    icon: 'Wrench',
    skills: [
      {
        id: 'elasticsearch',
        name: 'ELK Stack (Elasticsearch / Kibana)',
        categoryId: 'tools',
        context:
          'Log ingestion, index modeling, KQL correlation queries, and SOC incident triage dashboards built during Elevance Skills internship.',
        applications: ['SIEM engineering', 'KQL alerts', 'Brute-force detection'],
        relatedSkillIds: ['security-onion', 'wazuh', 'threat-detection'],
      },
      {
        id: 'security-onion',
        name: 'Security Onion & Wazuh',
        categoryId: 'tools',
        context:
          'Network security monitoring, host intrusion alerts, and unified Blue Team telemetry correlation across simulated APT stages.',
        applications: ['NSM telemetry', 'HIDS alerting', 'APT triage'],
        relatedSkillIds: ['elasticsearch', 'misp-sigma-yara', 'threat-detection'],
      },
      {
        id: 'misp-sigma-yara',
        name: 'MISP, Sigma & YARA',
        categoryId: 'tools',
        context:
          'Threat intelligence indicator sharing (MISP), vendor-agnostic SIEM rules (Sigma), and malware pattern matching (YARA).',
        applications: ['IOC correlation', 'Sigma rules', 'YARA signatures'],
        relatedSkillIds: ['security-onion', 'elasticsearch', 'threat-detection'],
      },
      {
        id: 'wireshark',
        name: 'Wireshark & TShark',
        categoryId: 'tools',
        context:
          'Live packet capture, display filtering, stream reassembly, and forensic 802.11 / DNS traffic investigation.',
        applications: ['PCAP forensics', '802.11 analysis', 'DNS inspection'],
        relatedSkillIds: ['network-traffic-analysis', 'tcp-ip', 'wireless-security'],
      },
      {
        id: 'burp-suite',
        name: 'Burp Suite & Metasploit',
        categoryId: 'tools',
        context:
          'HTTP/HTTPS proxy tampering, parameter fuzzing, and controlled exploit verification across HTB/THM lab targets.',
        applications: ['Web proxying', 'Controlled PoCs', 'Request fuzzing'],
        relatedSkillIds: ['web-security', 'kali-linux', 'nmap'],
      },
      {
        id: 'nmap',
        name: 'Nmap',
        categoryId: 'tools',
        context:
          'Active host discovery, service/OS fingerprinting, and NSE vulnerability scripting across lab subnets.',
        applications: ['Port auditing', 'Service mapping', 'NSE scripts'],
        relatedSkillIds: ['vulnerability-assessment', 'kali-linux', 'tcp-ip'],
      },
    ],
  },
]

export const allSkills: SkillItem[] = skillCategories.flatMap((cat) => cat.skills)

export function getSkillById(id: string): SkillItem | undefined {
  return allSkills.find((s) => s.id === id)
}
