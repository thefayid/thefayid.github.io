import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Terminal,
  Wifi,
  BarChart3,
  Radar,
  AlertTriangle,
  GitPullRequest,
  Play,
  RotateCcw,
} from 'lucide-react'

// ─── 1. AeroGuard Interactive WIDS/WIPS Simulator ───
export function AeroGuardVisual() {
  const [attackActive, setAttackActive] = useState(false)

  return (
    <div
      className="relative w-full h-[250px] sm:h-[280px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: attackActive
          ? 'linear-gradient(145deg, #160B18 0%, #0F172A 100%)'
          : 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Background Radar Circles & Sweep */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35">
        <div className={`w-[110px] h-[110px] rounded-full border ${attackActive ? 'border-rose-500/35' : 'border-sky-500/25'}`} />
        <div className={`w-[190px] h-[190px] rounded-full border ${attackActive ? 'border-rose-500/25' : 'border-sky-500/20'}`} />
        <div className={`w-[270px] h-[270px] rounded-full border ${attackActive ? 'border-rose-500/20' : 'border-sky-500/15'}`} />
        <motion.div
          className="absolute w-[270px] h-[270px] rounded-full pointer-events-none"
          style={{
            background: attackActive
              ? 'conic-gradient(from 0deg, rgba(244, 63, 94, 0.38) 0deg, transparent 70deg, transparent 360deg)'
              : 'conic-gradient(from 0deg, rgba(56, 189, 248, 0.32) 0deg, transparent 65deg, transparent 360deg)',
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: attackActive ? 3.2 : 8, ease: 'linear' }}
        />
      </div>

      {/* Top Console Header + Interactive Trigger */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 mr-1 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide truncate">
            AEROGUARD // WIDS
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setAttackActive((v) => !v)
          }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border transition-all cursor-pointer shrink-0 ${
            attackActive
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
              : 'bg-rose-500/15 text-rose-300 border-rose-500/40 hover:bg-rose-500/25'
          }`}
        >
          {attackActive ? <RotateCcw size={10} /> : <Play size={10} />}
          <span>{attackActive ? 'Reset Baseline' : 'Simulate Attack'}</span>
        </button>
      </div>

      {/* Live Telemetry Modules */}
      <div className="relative z-10 my-auto grid grid-cols-2 gap-2.5">
        <div
          className={`flex flex-col gap-1 p-2.5 sm:p-3 rounded-lg border backdrop-blur-md shadow-md transition-colors duration-300 ${
            attackActive
              ? 'border-rose-500/45 bg-rose-950/50'
              : 'border-sky-500/30 bg-slate-900/85'
          }`}
        >
          <div className={`flex items-center gap-1.5 text-[11px] font-mono font-semibold ${attackActive ? 'text-rose-400' : 'text-sky-400'}`}>
            {attackActive ? <AlertTriangle size={12} /> : <Wifi size={12} />}
            <span>{attackActive ? 'EVIL TWIN AP' : 'ISOLATION FOREST'}</span>
          </div>
          <span className="text-[10px] font-mono text-slate-200 leading-snug">
            {attackActive
              ? 'RSSI anomaly score -0.84 · Spoofed BSSID detected'
              : 'ML RSSI spatial anomaly profiling on 802.11 frames'}
          </span>
        </div>

        <div
          className={`flex flex-col gap-1 p-2.5 sm:p-3 rounded-lg border backdrop-blur-md shadow-md transition-colors duration-300 ${
            attackActive
              ? 'border-amber-500/45 bg-amber-950/40'
              : 'border-blue-500/30 bg-slate-900/85'
          }`}
        >
          <div className={`flex items-center gap-1.5 text-[11px] font-mono font-semibold ${attackActive ? 'text-amber-300' : 'text-blue-400'}`}>
            <ShieldCheck size={12} />
            <span>{attackActive ? 'WIPS RESPONSE' : 'ACTIVE WIPS'}</span>
          </div>
          <span className="text-[10px] font-mono text-slate-200 leading-snug">
            {attackActive
              ? 'Targeted countermeasure active · PCAP dump saved'
              : 'Deauth flood detection & automated forensic PCAP capture'}
          </span>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${attackActive ? 'bg-rose-400 animate-ping' : 'bg-emerald-400'}`} />
          <span>{attackActive ? 'ALERT: 802.11 Deauth Flood Mitigated' : 'Python · Scapy · Scikit-Learn'}</span>
        </span>
        <span className={`font-medium ${attackActive ? 'text-rose-300' : 'text-emerald-400'}`}>
          {attackActive ? 'forensic_01.pcap' : 'Interactive Demo'}
        </span>
      </div>
    </div>
  )
}

// ─── 2. PhoenixSec Interactive Pipeline Stepper ───
export function PhoenixSecVisual() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      title: 'SAST + Taint',
      tag: 'Flow trace',
      cmd: '$ phoenixsec scan --taint ./src',
      log: 'Found tainted path: req.query.id -> cursor.execute() at api/users.py:42',
    },
    {
      title: 'LSP Scan',
      tag: 'IDE feedback',
      cmd: '$ phoenixsec lsp --diagnostics',
      log: 'Inline warning emitted inside editor in real time before commit',
    },
    {
      title: 'Sandbox PoC',
      tag: 'Prune noise',
      cmd: '$ phoenixsec verify --sandbox',
      log: 'Agentic sandbox PoC confirmed exploitable SQLi; 4 unreachable alerts pruned',
    },
    {
      title: 'Self-Heal PR',
      tag: 'Patch & test',
      cmd: '$ phoenixsec heal --open-pr',
      log: 'Parameterized query patch compiled, tests passed, GitHub PR opened',
    },
  ]

  const current = steps[activeStep]!

  return (
    <div
      className="relative w-full h-[250px] sm:h-[280px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide">PHOENIXSEC // PIPELINE</span>
        </div>
        <span className="text-amber-300 font-mono text-[10px] bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/30">
          Click stages below
        </span>
      </div>

      {/* Clickable Pipeline Stage Tabs + Dynamic Terminal Trace */}
      <div className="my-auto space-y-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
          {steps.map((st, i) => {
            const isSelected = activeStep === i
            return (
              <button
                key={st.title}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveStep(i)
                }}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-sky-400/70 bg-sky-500/15 shadow-sm'
                    : 'border-slate-700/60 bg-slate-900/75 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[9.5px] font-mono font-bold ${isSelected ? 'text-sky-300' : 'text-slate-400'}`}>
                    0{i + 1}
                  </span>
                  {i === 3 ? (
                    <GitPullRequest size={11} className={isSelected ? 'text-emerald-400' : 'text-slate-500'} />
                  ) : (
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-sky-400' : 'bg-slate-600'}`} />
                  )}
                </div>
                <div className="font-display font-bold text-[11px] text-slate-100 truncate">{st.title}</div>
                <span className="text-[9px] font-mono text-slate-400 truncate block">{st.tag}</span>
              </button>
            )
          })}
        </div>

        {/* Dynamic Trace Output */}
        <div
          className="p-2.5 sm:p-3 rounded-lg border border-slate-700/60 font-mono text-[10px] text-slate-300 space-y-1 shadow-inner"
          style={{ background: 'rgba(6, 9, 18, 0.9)' }}
        >
          <div className="flex items-center gap-1.5 text-sky-400">
            <Terminal size={11} />
            <span>{current.cmd}</span>
          </div>
          <p className="text-emerald-300/95 pl-4 leading-snug">{current.log}</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Inter-procedural Taint + Sandboxed Verification</span>
        <span className="text-emerald-400 font-medium">Stage 0{activeStep + 1} / 04</span>
      </div>
    </div>
  )
}

// ─── 3. NetDeceive Interactive Honeypot Trap Switch ───
export function NetDeceiveVisual() {
  const [probeDetected, setProbeDetected] = useState(false)

  return (
    <div
      className="relative w-full h-[250px] sm:h-[280px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: probeDetected
          ? 'linear-gradient(145deg, #180A14 0%, #0F172A 100%)'
          : 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 mr-1 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-200 font-semibold tracking-wide truncate">NETDECEIVE // DECEPTION</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setProbeDetected((v) => !v)
          }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border transition-all cursor-pointer shrink-0 ${
            probeDetected
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
              : 'bg-sky-500/15 text-sky-300 border-sky-500/40 hover:bg-sky-500/25'
          }`}
        >
          {probeDetected ? <RotateCcw size={10} /> : <Radar size={10} />}
          <span>{probeDetected ? 'Clear Trap' : 'Simulate Probe'}</span>
        </button>
      </div>

      {/* Interactive Decoy & MITRE Grid */}
      <div className="my-auto grid grid-cols-2 gap-2.5">
        <div
          className={`p-2.5 sm:p-3 rounded-lg border backdrop-blur-md space-y-1 transition-colors ${
            probeDetected ? 'border-rose-500/50 bg-rose-950/45' : 'border-rose-500/30 bg-slate-900/85'
          }`}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-rose-400 font-bold">
            <Radar size={12} />
            <span>{probeDetected ? 'TARPIT ENGAGED' : 'REACTIVE TARPITTING'}</span>
          </div>
          <p className="text-[10px] font-mono text-slate-200 leading-snug">
            {probeDetected
              ? 'Fingerprint: nmap -sV on :2222 -> latency throttled'
              : 'Detects automated scanners & slows enumeration dynamically'}
          </p>
        </div>

        <div
          className={`p-2.5 sm:p-3 rounded-lg border backdrop-blur-md space-y-1 transition-colors ${
            probeDetected ? 'border-amber-500/50 bg-amber-950/35' : 'border-sky-500/30 bg-slate-900/85'
          }`}
        >
          <span className={`text-[10px] font-mono font-bold block ${probeDetected ? 'text-amber-300' : 'text-sky-400'}`}>
            {probeDetected ? '// MITRE ATT&CK: T1046' : '// LLM EMULATION & CTI'}
          </span>
          <p className="text-[10px] font-mono text-slate-200 leading-snug">
            {probeDetected
              ? 'LLM emulated SSH shell logged attacker TTPs to weekly brief'
              : 'Interactive decoy shells & automated weekly threat briefs'}
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Python · Flask · Next.js · Docker</span>
        <span className={`font-medium ${probeDetected ? 'text-rose-300' : 'text-sky-400'}`}>
          {probeDetected ? 'Mapped: T1046 / T1110' : 'MITRE ATT&CK Engine'}
        </span>
      </div>
    </div>
  )
}

// ─── 4. NEO Visual Artwork: Multimodal AI & Ghost Hands Operator ───
export function NEOVisual() {
  return (
    <div
      className="relative w-full h-[250px] sm:h-[280px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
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

      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>Dual Pipeline: Gemini API + Local Ollama</span>
        <span className="text-indigo-400 font-medium">Voice + GUI Operator</span>
      </div>
    </div>
  )
}

// ─── 5. PantherPOS Visual Artwork ───
export function PantherPOSVisual() {
  return (
    <div
      className="relative w-full h-[250px] sm:h-[280px] md:h-[305px] rounded-[var(--radius-xl)] overflow-hidden p-4 sm:p-5 flex flex-col justify-between border border-slate-700/60 shadow-xl transition-all duration-500"
      style={{
        background: 'linear-gradient(145deg, #090D1A 0%, #0F172A 100%)',
      }}
    >
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-700/60 font-mono text-[11px] text-slate-400">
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

      <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-700/60 text-slate-400">
        <span>TypeScript · Electron · Capacitor</span>
        <span className="text-emerald-400 font-medium">Public Builds Available</span>
      </div>
    </div>
  )
}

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
