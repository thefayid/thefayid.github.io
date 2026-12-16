import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  FileText,
  MapPin,
  Clock,
  Terminal,
  AlertCircle,
  RefreshCw,
} from 'lucide-react'
import { siteConfig, socialLinks } from '@data/portfolio'
import { SectionLabel } from '@components/ui'
import { Magnetic } from '@components/CustomCursor'
import { GitHubIcon, LinkedInIcon, InstagramIcon } from '@components/icons/SocialIcons'
import { fadeUp, EASE_OUT_EXPO } from '@utils/animations'
import { useEffect } from 'react'

type FormStatus = 'idle' | 'composed' | 'error'

const SUBJECT_OPTIONS = [
  'SOC / Blue Team Opportunity',
  'Cybersecurity & Networking Role',
  'Security Research & Tooling',
  'Wireless Security / AppSec Discussion',
  'General Inquiry',
]

export function Contact() {
  // Form State
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0])
  const [message, setMessage] = useState('')
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Copy Feedback States
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [copiedPayload, setCopiedPayload] = useState(false)

  // Local Time Telemetry (IST)
  const [currentTime, setCurrentTime] = useState('')
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 15000)
    return () => clearInterval(timer)
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2400)
  }

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(siteConfig.phone)
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2400)
  }

  const buildMailUrls = () => {
    const mailSubject = `[Portfolio] ${subject} — ${name.trim()}`
    const mailBody = `Hi Fayid,\n\n${message.trim()}\n\n---\nFrom: ${name.trim()}\nReply-to: ${email.trim()}`
    const encodedSubject = encodeURIComponent(mailSubject)
    const encodedBody = encodeURIComponent(mailBody)

    return {
      plainText: `To: ${siteConfig.email}\nSubject: ${mailSubject}\n\n${mailBody}`,
      mailtoHref: `mailto:${siteConfig.email}?subject=${encodedSubject}&body=${encodedBody}`,
      gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}&su=${encodedSubject}&body=${encodedBody}`,
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      setFormStatus('error')
      setErrorMessage('Please enter your name.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setFormStatus('error')
      setErrorMessage('Please provide a valid email address.')
      return
    }

    if (message.trim().length < 8) {
      setFormStatus('error')
      setErrorMessage('Message must be at least 8 characters long.')
      return
    }

    setErrorMessage('')
    const { mailtoHref } = buildMailUrls()
    window.location.href = mailtoHref
    setFormStatus('composed')
  }

  const handleCopyPayload = () => {
    const { plainText } = buildMailUrls()
    navigator.clipboard.writeText(plainText)
    setCopiedPayload(true)
    setTimeout(() => setCopiedPayload(false), 2400)
  }

  const handleResetForm = () => {
    setName('')
    setEmail('')
    setMessage('')
    setFormStatus('idle')
    setErrorMessage('')
  }

  const socialIconMap = {
    GitHub: GitHubIcon,
    LinkedIn: LinkedInIcon,
    Instagram: InstagramIcon,
  }

  const { gmailHref, mailtoHref } = buildMailUrls()

  return (
    <section
      id="contact"
      data-section="contact"
      className="section-wrapper"
    >
      {/* ── Ambient Radial Glow behind Contact Section ── */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, var(--accent) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container-site relative z-10">
        {/* ── Section Header ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="section-header-spacing"
        >
          <SectionLabel className="mb-2.5">07 // Initiate Contact</SectionLabel>
        </motion.div>

        {/* ── Main Two-Column Contact Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (6 Cols): Headline, Email, Phone, CV, Socials */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[var(--text-primary)] leading-[1.2]">
                Let&apos;s connect on{' '}
                <span className="text-[var(--accent)]">
                  security &amp; systems roles.
                </span>
              </h2>

              <p className="type-body text-base sm:text-lg text-[var(--text-secondary)] mt-4 leading-relaxed max-w-xl">
                Open to SOC / Blue Team internships, junior cybersecurity engineering roles, and networking discussions. Reach me directly by email, phone, or LinkedIn.
              </p>
            </div>

            {/* Direct Contact Cards (Email + Phone) */}
            <div className="space-y-3.5">
              {/* Direct Email Card */}
              <div
                className="p-4 sm:p-5 rounded-[var(--radius-xl)] border border-[var(--border)] transition-all duration-300 hover:border-[var(--border-strong)]"
                style={{ background: 'var(--bg-card)' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="p-3 rounded-lg border border-[var(--border-subtle)] text-[var(--accent)] shrink-0"
                      style={{ background: 'var(--bg-elevated)' }}
                    >
                      <Mail size={19} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-tertiary)] block">
                        Direct Email
                      </span>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors truncate block"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <Magnetic strength={0.15}>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn btn-outline btn-sm inline-flex items-center gap-2 cursor-pointer font-mono text-xs w-full sm:w-auto justify-center"
                      aria-label="Copy email address"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={13} className="text-emerald-500" />
                          <span className="text-emerald-500 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </div>

              {/* Direct Phone Card */}
              <div
                className="p-4 sm:p-5 rounded-[var(--radius-xl)] border border-[var(--border)] transition-all duration-300 hover:border-[var(--border-strong)]"
                style={{ background: 'var(--bg-card)' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="p-3 rounded-lg border border-[var(--border-subtle)] text-[var(--accent)] shrink-0"
                      style={{ background: 'var(--bg-elevated)' }}
                    >
                      <Phone size={19} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-tertiary)] block">
                        Phone / WhatsApp
                      </span>
                      <a
                        href={`tel:${siteConfig.phone}`}
                        className="font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors truncate block"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  <Magnetic strength={0.15}>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="btn btn-outline btn-sm inline-flex items-center gap-2 cursor-pointer font-mono text-xs w-full sm:w-auto justify-center"
                      aria-label="Copy phone number"
                    >
                      {copiedPhone ? (
                        <>
                          <Check size={13} className="text-emerald-500" />
                          <span className="text-emerald-500 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy Phone</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>

            {/* Resume Button */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Magnetic strength={0.2}>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-md inline-flex items-center gap-2 font-mono text-xs"
                  style={{
                    background: 'var(--accent)',
                    color: '#ffffff',
                    boxShadow: 'var(--glow-accent)',
                  }}
                >
                  <FileText size={15} />
                  <span>Open Official CV</span>
                  <ArrowUpRight size={13} />
                </a>
              </Magnetic>

              <span className="text-xs font-mono text-[var(--text-tertiary)]">
                [ PDF · Updated 2026 ]
              </span>
            </div>

            {/* Social Links Row */}
            <div className="pt-4 border-t border-[var(--border)] space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] block">
                // Profiles
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {socialLinks.map((link) => {
                  const Icon = socialIconMap[link.label as keyof typeof socialIconMap] || ArrowUpRight

                  return (
                    <Magnetic key={link.label} strength={0.15}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-[var(--radius-lg)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)] transition-all flex items-center justify-between group cursor-pointer block"
                        style={{ background: 'var(--bg-card)' }}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={16} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors" />
                          <div>
                            <span className="font-display font-bold text-xs text-[var(--text-primary)] block">
                              {link.label}
                            </span>
                            <span className="font-mono text-[10px] text-[var(--text-tertiary)] block">
                              {link.handle}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight size={12} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </Magnetic>
                  )
                })}
              </div>
            </div>

            {/* Location & Timezone */}
            <div
              className="p-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-3"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[var(--text-primary)] font-semibold">OPEN TO ROLES</span>
                <span className="text-[var(--text-tertiary)]">· Cybersecurity &amp; Networking</span>
              </div>

              <div className="flex items-center gap-3 text-[var(--text-tertiary)] text-[11px]">
                <div className="flex items-center gap-1">
                  <MapPin size={11} />
                  <span>Ernakulam, Kerala</span>
                </div>
                <span>·</span>
                <div className="flex items-center gap-1 text-[var(--accent)] font-semibold">
                  <Clock size={11} />
                  <span>{currentTime ? `${currentTime} IST` : 'IST (UTC+05:30)'}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (6 Cols): Direct Email Composer (Honest mailto + Gmail Web + Copy) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <div
              className="p-6 sm:p-8 rounded-[var(--radius-2xl)] border border-[var(--border)] shadow-2xl relative overflow-hidden"
              style={{ background: 'var(--bg-card)' }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
                style={{ opacity: 0.85 }}
              />

              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)] mb-6 font-mono text-xs">
                <div className="flex items-center gap-2 text-[var(--accent)] font-semibold">
                  <Terminal size={14} />
                  <span>// DIRECT EMAIL COMPOSER</span>
                </div>
                <span className="hidden xs:inline text-[var(--text-tertiary)] text-[10px]">
                  Routes to {siteConfig.email}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {formStatus === 'composed' ? (
                  <motion.div
                    key="composed"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="py-5 text-center space-y-5"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <Check size={24} />
                    </div>

                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-500 font-bold block mb-1">
                        Draft Prepared
                      </span>
                      <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        Ready to Send via Email
                      </h3>
                    </div>

                    <p className="type-body-sm text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                      Your mail client has been prompted with your pre-filled draft to <span className="text-[var(--accent)] font-mono">{siteConfig.email}</span>. If your browser doesn&apos;t open a default mail app, use Gmail Web or copy the draft directly below.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <a
                        href={gmailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm inline-flex items-center gap-2 font-mono text-xs w-full sm:w-auto justify-center"
                        style={{ background: 'var(--accent)', color: '#ffffff' }}
                      >
                        <Mail size={13} />
                        <span>Open in Gmail Web</span>
                        <ArrowUpRight size={12} />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyPayload}
                        className="btn btn-outline btn-sm inline-flex items-center gap-2 font-mono text-xs cursor-pointer w-full sm:w-auto justify-center"
                      >
                        {copiedPayload ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                        <span>{copiedPayload ? 'Copied Draft' : 'Copy Message'}</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-mono">
                      <a
                        href={mailtoHref}
                        className="text-[var(--accent)] hover:underline"
                      >
                        Re-open Mail App
                      </a>
                      <span className="text-[var(--border-strong)]">·</span>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <RefreshCw size={12} />
                        <span>Edit Draft</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="sender-name"
                          className="font-mono text-xs text-[var(--text-secondary)] flex items-center justify-between"
                        >
                          <span>Your Name</span>
                          <span className="text-[10px] text-[var(--accent)] font-bold">*</span>
                        </label>
                        <input
                          id="sender-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Recruiter / Hiring Lead"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="sender-email"
                          className="font-mono text-xs text-[var(--text-secondary)] flex items-center justify-between"
                        >
                          <span>Your Email</span>
                          <span className="text-[10px] text-[var(--accent)] font-bold">*</span>
                        </label>
                        <input
                          id="sender-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="sender-subject"
                        className="font-mono text-xs text-[var(--text-secondary)] flex items-center justify-between"
                      >
                        <span>Subject</span>
                        <span className="text-[10px] text-[var(--text-tertiary)]">Select</span>
                      </label>
                      <select
                        id="sender-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all cursor-pointer"
                      >
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[var(--bg-primary)]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="sender-message"
                        className="font-mono text-xs text-[var(--text-secondary)] flex items-center justify-between"
                      >
                        <span>Message</span>
                        <span className="text-[10px] text-[var(--text-tertiary)] font-mono">
                          {message.length} chars
                        </span>
                      </label>
                      <textarea
                        id="sender-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share role details, interview availability, or technical inquiry..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all resize-none"
                      />
                    </div>

                    {errorMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-500 dark:text-rose-400 font-mono text-xs flex items-center gap-2"
                      >
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{errorMessage}</span>
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 rounded-lg font-mono text-xs font-bold text-white transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_var(--accent-glow)]"
                      style={{
                        background: 'var(--accent)',
                      }}
                    >
                      <Send size={14} />
                      <span>Compose &amp; Send Email</span>
                    </button>

                    <p className="text-[10px] font-mono text-[var(--text-tertiary)] text-center pt-1">
                      Opens your email client or Gmail Web with zero third-party tracking.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
