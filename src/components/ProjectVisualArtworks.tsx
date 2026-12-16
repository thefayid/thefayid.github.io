import { motion } from 'framer-motion'
import {
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Wifi,
  BarChart3,
  Radar,
} from 'lucide-react'

// ─── 1. AeroGuard Visual Artwork: Wireless Intrusion Detection & RSSI Anomaly Profiling ───
export function AeroGuardVisual() {
  return (
    <div
      className="relative w-full h-[240px] sm:h-[275px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Background Radar Circles & Grid */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35">
        <div className="w-[110px] h-[110px] rounded-full border border-sky-500/25" />
        <div className="w-[190px] h-[190px] rounded-full border border-sky-500/20" />
        <div className="w-[270px] h-[270px] rounded-full border border-sky-500/15" />
        <div className="absolute w-full h-[1px] bg-sky-500/20" />
        <div className="absolute h-full w-[1px] bg-sky-500/20" />

        {/* Rotating Radar Sweep Beam */}
        <motion.div
          className="absolute w-[270px] h-[270px] rounded-full pointer-events-none"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(56, 189, 248, 0.35) 0deg, transparent 65deg, transparent 360deg)',
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
        />
      </div>

      {/* Top Console Title Bar with Hardware Dots */}
      <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide">AEROGUARD // WIDS &amp; WIPS</span>
        </div>
        <span className="text-sky-400 font-mono text-[10px] bg-sky-500/15 px-2 py-0.5 rounded border border-sky-500/30">
          802.11 · SCAPY
        </span>
      </div>

      {/* Core Architecture Modules */}
      <div className="relative z-10 my-auto grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-1 p-2.5 sm:p-3 rounded-lg border border-sky-500/30 bg-slate-900/85 backdrop-blur-md shadow-md">
          <div className="flex items-center gap-1.5 text-xs font-mono text-sky-400 font-semibold">
            <Wifi size={13} />
            <span>ISOLATION FOREST</span>
          </div>
          <span className="text-[10px] font-mono text-slate-300 leading-snug">
            ML RSSI spatial anomaly profiling for Evil Twin APs
          </span>
        </div>

        <div className="flex flex-col gap-1 p-2.5 sm:p-3 rounded-lg border border-blue-500/30 bg-slate-900/85 backdrop-blur-md shadow-md">
          <div className="flex items-center gap-1.5 text-xs font-mono text-blue-400 font-semibold">
            <ShieldCheck size={13} />
            <span>ACTIVE WIPS</span>
          </div>
          <span className="text-[10px] font-mono text-slate-300 leading-snug">
            Deauth flood detection &amp; forensic PCAP capture
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Stack: Python · Scapy · Scikit-Learn</span>
        <span className="text-emerald-400 font-medium">Docker Containerized</span>
      </div>
    </div>
  )
}

// ─── 2. PhoenixSec Visual Artwork: Autonomous DevSecOps Pipeline Architecture ───
export function PhoenixSecVisual() {
  const steps = [
    { title: 'SAST + Taint', tag: 'Inter-procedural flow' },
    { title: 'LSP Scan', tag: 'Real-time IDE diagnostics' },
    { title: 'Exploit Sandbox', tag: 'Prune false positives' },
    { title: 'Self-Heal PR', tag: 'Compile & verify patch' },
  ]

  return (
    <div
      className="relative w-full h-[240px] sm:h-[275px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Top Console Title Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide">PHOENIXSEC // DEVSECOPS ENGINE</span>
        </div>
        <span className="text-amber-400 font-mono text-[10px] bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/30">
          TAINT + LSP
        </span>
      </div>

      {/* Pipeline Stage Architecture Flow */}
      <div className="my-auto space-y-2.5 sm:space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {steps.map((st, i) => (
            <div
              key={st.title}
              className="p-2 sm:p-2.5 rounded-lg border border-slate-700/60 bg-slate-900/75 backdrop-blur-md flex flex-col justify-between shadow-sm"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono text-slate-400 font-bold">0{i + 1}</span>
                <CheckCircle2 size={12} className="text-emerald-400" />
              </div>
              <h5 className="font-display font-bold text-xs text-slate-100 mb-0.5">{st.title}</h5>
              <span className="text-[9px] font-mono text-slate-400 leading-tight">{st.tag}</span>
            </div>
          ))}
        </div>

        {/* Architecture Flow Summary */}
        <div
          className="p-2.5 sm:p-3 rounded-lg border border-slate-700/60 font-mono text-[10px] text-slate-300 space-y-1 shadow-inner"
          style={{ background: 'rgba(6, 9, 18, 0.9)' }}
        >
          <div className="flex items-center gap-2 text-sky-400">
            <Terminal size={12} />
            <span>pipeline: taint-graph -&gt; sandbox-PoC -&gt; PR-remediation</span>
          </div>
          <p className="text-slate-400 pl-4">
            Autonomous patch generation &amp; regression verification loop
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Static + Agentic PoC Validation</span>
        <span className="text-emerald-400 font-medium">GitHub PR Automation</span>
      </div>
    </div>
  )
}

// ─── 3. NetDeceive Visual Artwork: Adaptive Honeypot Network & MITRE ATT&CK ───
export function NetDeceiveVisual() {
  return (
    <div
      className="relative w-full h-[240px] sm:h-[275px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Top Console Title Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide">NETDECEIVE // HONEYPOT MATRIX</span>
        </div>
        <span className="text-rose-400 font-mono text-[10px] bg-rose-500/15 px-2 py-0.5 rounded border border-rose-500/30">
          MITRE ATT&amp;CK
        </span>
      </div>

      {/* Architecture Grid */}
      <div className="my-auto grid grid-cols-2 gap-2.5">
        <div className="p-2.5 sm:p-3 rounded-lg border border-rose-500/30 bg-slate-900/85 backdrop-blur-md space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-rose-400 font-bold">
            <Radar size={12} />
            <span>REACTIVE TARPITTING</span>
          </div>
          <p className="text-[10px] font-mono text-slate-300 leading-snug">
            Detects automated scanners &amp; slows adversary enumeration dynamically
          </p>
        </div>

        <div className="p-2.5 sm:p-3 rounded-lg border border-sky-500/30 bg-slate-900/85 backdrop-blur-md space-y-1">
          <span className="text-[10px] font-mono text-sky-400 font-bold block">
            // LLM EMULATION &amp; CTI
          </span>
          <p className="text-[10px] font-mono text-slate-300 leading-snug">
            Interactive decoy shells &amp; automated weekly threat intel briefs
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Stack: Python · Flask · Next.js · Docker</span>
        <span className="text-rose-400 font-medium">Deception Telemetry</span>
      </div>
    </div>
  )
}

// ─── 4. NEO Visual Artwork: Multimodal AI & Ghost Hands Operator ───
export function NEOVisual() {
  return (
    <div
      className="relative w-full h-[240px] sm:h-[275px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Top Console Title Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide">NEO // VOICE COMPUTER AGENT</span>
        </div>
        <span className="text-indigo-400 font-mono text-[10px] bg-indigo-500/15 px-2 py-0.5 rounded border border-indigo-500/30">
          GHOST HANDS
        </span>
      </div>

      {/* Core AI Orchestration Diagram */}
      <div className="my-auto grid grid-cols-2 gap-2.5">
        <div className="p-2.5 sm:p-3 rounded-lg border border-indigo-500/30 bg-slate-900/85 backdrop-blur-md">
          <span className="text-[10px] font-mono text-indigo-400 font-bold block mb-1">
            // ZERO CURSOR HIJACK
          </span>
          <p className="text-[11px] font-mono text-slate-200 leading-snug">
            Background OS &amp; browser workflow automation
          </p>
        </div>
        <div className="p-2.5 sm:p-3 rounded-lg border border-purple-500/30 bg-slate-900/85 backdrop-blur-md">
          <span className="text-[10px] font-mono text-purple-400 font-bold block mb-1">
            // DUAL-VERIFIED ENGINE
          </span>
          <p className="text-[11px] font-mono text-slate-200 leading-snug">
            Whisper STT + Multimodal Vision + Local Ollama
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Dual Pipeline: Gemini API + Local Ollama</span>
        <span className="text-indigo-400 font-medium">Voice + GUI Operator</span>
      </div>
    </div>
  )
}

// ─── 5. PantherPOS Visual Artwork: Offline-First Retail & Analytics ───
export function PantherPOSVisual() {
  return (
    <div
      className="relative w-full h-[240px] sm:h-[275px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Top Console Title Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide">PANTHER POS // OFFLINE ENGINE</span>
        </div>
        <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/30">
          PRIVATE SOURCE
        </span>
      </div>

      {/* Retail Architecture */}
      <div className="my-auto">
        <div className="p-3 rounded-lg border border-slate-700/60 bg-slate-900/85 backdrop-blur-md space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-200 font-semibold">Local-First Billing &amp; Inventory</span>
            <span className="text-emerald-400 text-[11px]">Zero Cloud Dependency</span>
          </div>
          <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <BarChart3 size={13} className="text-sky-400" />
              <span>AI Business Intelligence</span>
            </span>
            <span className="text-slate-300">OTA Release Channel</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>TypeScript · Electron · Capacitor</span>
        <span className="text-emerald-400 font-medium">Public Builds Available</span>
      </div>
    </div>
  )
}

// ─── Dispatcher ───
export function ProjectVisualArtwork({ slug }: { slug: string }) {
  switch (slug) {
    case 'aeroguard-wids':
      return <AeroGuardVisual />
    case 'phoenixsec':
      return <PhoenixSecVisual />
    case 'net-deceive':
      return <NetDeceiveVisual />
    case 'neo-autonomous-computer-operator':
      return <NEOVisual />
    case 'pantherpos':
      return <PantherPOSVisual />
    default:
      return <AeroGuardVisual />
  }
}
