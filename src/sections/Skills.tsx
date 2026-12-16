import { motion } from 'framer-motion'
import { Shield, Network, Terminal, Code2, Wrench, ArrowUpRight } from 'lucide-react'
import { skillCategories } from '@data/skills'
import { SectionLabel } from '@components/ui'
import { fadeUp, staggerContainer } from '@utils/animations'

const categoryIcons = {
  security: Shield,
  networking: Network,
  systems: Terminal,
  development: Code2,
  tools: Wrench,
}

const proofMap: Record<string, { label: string; href: string }> = {
  security: { label: 'Elevance SOC · Kerala Police', href: '#experience' },
  networking: { label: 'AeroGuard WIDS · Packet Tracer', href: '#projects' },
  systems: { label: 'PhoenixSec · NetDeceive', href: '#projects' },
  development: { label: 'AeroGuard · PhoenixSec · NEO', href: '#projects' },
  tools: { label: 'ELK / Security Onion · Labs', href: '#labs' },
}

export function Skills() {
  return (
    <section
      id="skills"
      data-section="skills"
      className="section-wrapper"
    >
      <div className="container-site">
        {/* ── Section Header ── */}
        <div className="section-header-spacing flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <SectionLabel className="mb-2.5">03 // Technical Stack</SectionLabel>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] leading-[1.2]">
              Skills &amp; Tooling
            </h2>
            <p className="type-body text-base sm:text-lg text-[var(--text-secondary)] mt-3 leading-relaxed">
              Practical tooling applied across SOC monitoring, packet inspection, DevSecOps automation, and offensive/defensive labs.
            </p>
          </motion.div>
        </div>

        {/* ── Clean Scannable 5-Group Grid with Proof Links ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-5% 0px' }}
        >
          {skillCategories.map((cat) => {
            const IconComp = categoryIcons[cat.id]
            const proof = proofMap[cat.id]

            return (
              <motion.div
                key={cat.id}
                variants={fadeUp}
                className="p-6 rounded-[var(--radius-xl)] border border-[var(--border)] flex flex-col justify-between transition-all duration-300 hover:border-[var(--accent-border)] hover:-translate-y-0.5"
                style={{
                  background: 'var(--bg-card)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="p-2 rounded-lg border border-[var(--border-subtle)]"
                        style={{
                          background: 'var(--bg-elevated)',
                          color: cat.accentColor,
                        }}
                      >
                        <IconComp size={16} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-[var(--text-tertiary)] block">
                          // {cat.index}
                        </span>
                        <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                          {cat.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                    {cat.tagline}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {cat.skills.map((skill) => (
                      <span key={skill.id} className="tech-badge">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {proof && (
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[var(--text-tertiary)]">Applied in:</span>
                    <a
                      href={proof.href}
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline font-medium"
                    >
                      <span>{proof.label}</span>
                      <ArrowUpRight size={11} />
                    </a>
                  </div>
                )}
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
