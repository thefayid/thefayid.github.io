import { motion } from 'framer-motion'
import { Shield, Boxes, Flame, GraduationCap, ArrowUpRight, BookOpen } from 'lucide-react'
import { securityLabsData, platformMetadata, type LabPlatform } from '@data/labs'
import { SectionLabel } from '@components/ui'
import { fadeUp, staggerContainer } from '@utils/animations'

const platformIcons: Record<LabPlatform, typeof Shield> = {
  'Hack The Box': Boxes,
  'TryHackMe': Flame,
  'CYLAB Academy': GraduationCap,
}

export function Labs() {
  const platforms: LabPlatform[] = ['TryHackMe', 'Hack The Box', 'CYLAB Academy']

  return (
    <section
      id="labs"
      data-section="labs"
      className="section-wrapper"
    >
      <div className="container-site">
        {/* ── Section Header ── */}
        <div className="section-header-spacing flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <SectionLabel className="mb-2.5">04 // Practical Security &amp; Writeups</SectionLabel>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] leading-[1.2]">
              Cybersecurity Labs
            </h2>
            <p className="type-body text-base sm:text-lg text-[var(--text-secondary)] mt-3 leading-relaxed">
              Packet forensics, SIEM rules, Linux privilege escalation, and 802.11 protocol labs documented openly on GitHub.
            </p>
          </motion.div>

          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            href="https://github.com/thefayid/Fayid-Writeups-"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-md inline-flex items-center gap-2 font-mono text-xs self-start lg:self-auto"
          >
            <BookOpen size={14} className="text-[var(--accent)]" />
            <span>View Full Writeups Repo</span>
            <ArrowUpRight size={13} />
          </motion.a>
        </div>

        {/* ── Clean 3-Platform Labs Grid ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-5% 0px' }}
        >
          {platforms.map((platformKey) => {
            const meta = platformMetadata[platformKey]
            const PlatformIcon = platformIcons[platformKey]
            const labs = securityLabsData.filter((l) => l.platform === platformKey && !l.isPlaceholder)
            const firstWriteup = labs.find((l) => l.writeupUrl)?.writeupUrl || 'https://github.com/thefayid/Fayid-Writeups-'

            return (
              <motion.div
                key={meta.id}
                variants={fadeUp}
                className="p-6 rounded-[var(--radius-xl)] border border-[var(--border)] flex flex-col justify-between transition-colors duration-300 hover:border-[var(--border-strong)]"
                style={{
                  background: 'var(--bg-card)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="p-2 rounded-lg border border-[var(--border-subtle)]"
                        style={{
                          background: 'var(--bg-elevated)',
                          color: meta.accentColor,
                        }}
                      >
                        <PlatformIcon size={16} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] block">
                          // {meta.shortCode}
                        </span>
                        <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                          {meta.name}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                      {labs.length} Labs
                    </span>
                  </div>

                  {/* Completed Modules List */}
                  <div className="space-y-3 mb-5">
                    {labs.map((lab) => (
                      <div
                        key={lab.id}
                        className="p-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)]"
                        style={{ background: 'var(--bg-elevated)' }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-display font-semibold text-xs text-[var(--text-primary)]">
                            {lab.title}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-[var(--text-tertiary)]">
                          {lab.technologies.slice(0, 4).join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--text-tertiary)] text-[11px] truncate mr-2">
                    {meta.focus}
                  </span>
                  <a
                    href={firstWriteup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline shrink-0"
                  >
                    <span>Notes</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Section End Chapter Divider */}
        <div className="section-divider" />
      </div>
    </section>
  )
}
