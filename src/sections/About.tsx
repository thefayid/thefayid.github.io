import { motion } from 'framer-motion'
import { GraduationCap, Shield, Radio, Layers, Activity, Code2, Sparkles } from 'lucide-react'
import { aboutBio } from '@data/portfolio'
import { SectionLabel } from '@components/ui'
import { fadeUp, staggerContainer } from '@utils/animations'

export function About() {
  return (
    <section
      id="about"
      data-section="about"
      className="section-wrapper"
    >
      <div className="container-site relative z-10">
        {/* ── Section Header ── */}
        <div className="section-header-spacing max-w-2xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <SectionLabel className="mb-2">06 // Background &amp; Focus</SectionLabel>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight">
              About Me
            </h2>
          </motion.div>
        </div>

        {/* ── Clean Two-Column Layout: Bio + Education | Core Disciplines ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (6 Cols): Concise Summary + Education */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="space-y-3">
              <p className="type-body-sm text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                I&apos;m <strong className="text-[var(--accent)] font-bold">Rahman Fayid PM</strong>, a BCA Cyber Security student (2024–2027) at <strong className="font-semibold">Jain Deemed-To-Be University, Kochi</strong>, focused on SOC operations, network defense, and security tooling in Python and TypeScript.
              </p>
              <p className="type-body-sm text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Whether writing ELK / Security Onion correlation rules during my Blue Team internship, assisting Kerala Police officers with cybercrime case analysis, or engineering open-source wireless WIDS and honeypot platforms, I focus on verifiable, packet-level defense.
              </p>
            </div>

            {/* Education Card */}
            <div
              className="p-4 sm:p-5 rounded-[var(--radius-xl)] border border-[var(--border)] space-y-2.5"
              style={{ background: 'var(--bg-card)' }}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)] font-mono text-[11px]">
                <div className="flex items-center gap-2 text-[var(--text-primary)] font-semibold">
                  <GraduationCap size={14} className="text-[var(--accent)]" />
                  <span>Education</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  2024 – 2027
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)]">
                  {aboutBio.degree} — {aboutBio.specialization}
                </h3>
                <p className="font-mono text-[11px] text-[var(--accent)] mt-0.5">
                  {aboutBio.university}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column (6 Cols): 6 Core Focus Areas */}
          <motion.div
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
            variants={staggerContainer(0.04)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {aboutBio.coreAreas.map((area, idx) => (
              <motion.div
                key={area.label}
                variants={fadeUp}
                className="p-3.5 rounded-[var(--radius-lg)] border border-[var(--border)] transition-colors duration-200 hover:border-[var(--accent-border)]"
                style={{ background: 'var(--bg-card)' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  {idx === 0 && <Activity size={13} className="text-[var(--accent)] shrink-0" />}
                  {idx === 1 && <Radio size={13} className="text-[var(--accent)] shrink-0" />}
                  {idx === 2 && <Layers size={13} className="text-[var(--accent)] shrink-0" />}
                  {idx === 3 && <Shield size={13} className="text-[var(--accent)] shrink-0" />}
                  {idx === 4 && <Code2 size={13} className="text-[var(--accent)] shrink-0" />}
                  {idx === 5 && <Sparkles size={13} className="text-[var(--accent)] shrink-0" />}
                  <span className="text-xs font-display font-bold text-[var(--text-primary)]">
                    {area.label}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Section End Chapter Divider */}
        <div className="section-divider" />
      </div>
    </section>
  )
}
