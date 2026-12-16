import { motion } from 'framer-motion'
import { Shield, Boxes, Flame, GraduationCap, ArrowUpRight, BookOpen, FileText } from 'lucide-react'
import { securityLabsData, platformMetadata, type LabPlatform } from '@data/labs'
import { SectionLabel } from '@components/ui'
import { fadeUp, staggerContainer } from '@utils/animations'

const platformIcons: Record<LabPlatform, typeof Shield> = {
  'Hack The Box': Boxes,
  'TryHackMe': Flame,
  'CYLAB Academy': GraduationCap,
}

const publishedTryHackMeWriteups = [
  {
    name: 'Corridor',
    topic: 'IDOR & MD5 Hash Enumeration',
    url: 'https://github.com/thefayid/Fayid-Writeups-/blob/main/writeups/TryHackMe/Corridor.md',
  },
  {
    name: 'TakeOver',
    topic: 'Subdomain Enumeration & Recon',
    url: 'https://github.com/thefayid/Fayid-Writeups-/blob/main/writeups/TryHackMe/TakeOver.md',
  },
  {
    name: 'W1seGuy',
    topic: 'XOR Cryptography & Key Recovery',
    url: 'https://github.com/thefayid/Fayid-Writeups-/blob/main/writeups/TryHackMe/W1seGuy.md',
  },
  {
    name: 'md2pdf',
    topic: 'Web Exploitation & Internal Pivot',
    url: 'https://github.com/thefayid/Fayid-Writeups-/blob/main/writeups/TryHackMe/md2pdf.md',
  },
]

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
              Packet forensics, SIEM rules, Linux privilege escalation, and documented TryHackMe walkthroughs on GitHub.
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
            <span>View All Writeups on GitHub</span>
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
            const fallbackWriteup =
              labs.find((l) => l.writeupUrl)?.writeupUrl || 'https://github.com/thefayid/Fayid-Writeups-'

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
                      {platformKey === 'TryHackMe' ? `${publishedTryHackMeWriteups.length} Writeups` : `${labs.length} Labs`}
                    </span>
                  </div>

                  {/* Direct Published TryHackMe Writeups OR Lab Entries */}
                  {platformKey === 'TryHackMe' ? (
                    <div className="space-y-2.5 mb-5">
                      {publishedTryHackMeWriteups.map((w) => (
                        <a
                          key={w.name}
                          href={w.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/item p-2.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] flex items-center justify-between gap-2 transition-colors"
                          style={{ background: 'var(--bg-elevated)' }}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-display font-semibold text-xs text-[var(--text-primary)] group-hover/item:text-[var(--accent)] transition-colors">
                              <FileText size={11} className="text-[var(--accent)] shrink-0" />
                              <span className="truncate">{w.name}.md</span>
                            </div>
                            <p className="font-mono text-[10px] text-[var(--text-tertiary)] truncate mt-0.5">
                              {w.topic}
                            </p>
                          </div>
                          <ArrowUpRight size={12} className="text-[var(--text-tertiary)] group-hover/item:text-[var(--accent)] shrink-0" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3 mb-5">
                      {labs.map((lab) => {
                        const Wrapper = lab.writeupUrl ? 'a' : 'div'
                        const linkProps = lab.writeupUrl
                          ? { href: lab.writeupUrl, target: '_blank', rel: 'noopener noreferrer' }
                          : {}
                        return (
                          <Wrapper
                            key={lab.id}
                            {...linkProps}
                            className={`block p-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] ${
                              lab.writeupUrl ? 'hover:border-[var(--accent-border)] transition-colors group/lab' : ''
                            }`}
                            style={{ background: 'var(--bg-elevated)' }}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-display font-semibold text-xs text-[var(--text-primary)] group-hover/lab:text-[var(--accent)] transition-colors">
                                {lab.title}
                              </span>
                              {lab.writeupUrl && (
                                <ArrowUpRight size={11} className="text-[var(--text-tertiary)] group-hover/lab:text-[var(--accent)] shrink-0" />
                              )}
                            </div>
                            <p className="font-mono text-[10px] text-[var(--text-tertiary)]">
                              {lab.technologies.slice(0, 4).join(' · ')}
                            </p>
                          </Wrapper>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--text-tertiary)] text-[11px] truncate mr-2">
                    {meta.focus}
                  </span>
                  <a
                    href={fallbackWriteup}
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
