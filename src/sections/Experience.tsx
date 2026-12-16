import { motion } from 'framer-motion'
import { Calendar, MapPin, Shield, ShieldCheck, CheckCircle2, Award, ExternalLink } from 'lucide-react'
import { experiences, activities } from '@data/portfolio'
import { credentialsData } from '@data/credentials'
import { SectionLabel } from '@components/ui'
import { fadeUp, staggerContainer } from '@utils/animations'

export function Experience() {
  const certifications = credentialsData.filter((c) => c.type === 'certification')

  return (
    <section
      id="experience"
      data-section="experience"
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
            <SectionLabel className="mb-2.5">01 // Field Experience &amp; Accreditations</SectionLabel>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[var(--text-primary)] leading-[1.2]">
              Experience &amp; Certifications
            </h2>
            <p className="type-body text-base sm:text-lg text-[var(--text-secondary)] mt-3 leading-relaxed">
              Hands-on Blue Team / SOC engineering, Kerala Police cybercrime case analysis, and verified technical coursework.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex items-center gap-3 px-4 py-2.5 rounded-[var(--radius-lg)] border border-[var(--border)] font-mono text-xs text-[var(--text-secondary)] self-start md:self-auto"
            style={{ background: 'var(--bg-card)' }}
          >
            <Shield size={14} className="text-[var(--accent)]" />
            <span className="font-semibold text-[var(--text-primary)]">{experiences.length} Internships</span>
            <span className="text-[var(--border-strong)]">|</span>
            <span>{certifications.length} Certifications</span>
          </motion.div>
        </div>

        {/* ── Internships Grid (2 Side-by-Side Dossier Cards) ── */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-10"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-5% 0px' }}
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={fadeUp}
              className="rounded-[var(--radius-xl)] border border-[var(--border)] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-[var(--border-strong)]"
              style={{
                background: 'var(--bg-card)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div>
                {/* Top Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent-border)]">
                    Internship
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-tertiary)]">
                    <Calendar size={12} className="text-[var(--accent)]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Role & Company */}
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] leading-snug mb-1.5">
                  {exp.role}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs mb-4">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {exp.company}
                  </span>
                  <span className="text-[var(--text-tertiary)]">·</span>
                  <span className="flex items-center gap-1 text-[var(--text-tertiary)]">
                    <MapPin size={11} />
                    <span>{exp.location}</span>
                  </span>
                </div>

                {/* Concrete Contributions */}
                <ul className="space-y-2 mb-5">
                  {exp.exposure.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 size={14} className="text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Badges */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Certifications & Community Strip (Compact Single Grid) ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8"
        >
          {/* Left 7 Cols: Verified Courses & Certifications */}
          <div
            className="lg:col-span-7 p-6 rounded-[var(--radius-xl)] border border-[var(--border)]"
            style={{ background: 'var(--bg-card)' }}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                <ShieldCheck size={15} className="text-[var(--accent)]" />
                <span>Certifications &amp; Coursework</span>
              </div>
              <a
                href="https://www.linkedin.com/in/rahmanfayid/details/certifications/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)] hover:underline"
              >
                <span>Verify on LinkedIn</span>
                <ExternalLink size={10} />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert) => {
                const Tag = cert.verificationUrl ? 'a' : 'div'
                const linkProps = cert.verificationUrl
                  ? { href: cert.verificationUrl, target: '_blank', rel: 'noopener noreferrer' }
                  : {}
                return (
                  <Tag
                    key={cert.id}
                    {...linkProps}
                    className={`p-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] flex flex-col justify-between gap-1 ${
                      cert.verificationUrl ? 'hover:border-[var(--accent-border)] transition-colors group/cert' : ''
                    }`}
                    style={{ background: 'var(--bg-elevated)' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)] leading-snug group-hover/cert:text-[var(--accent)] transition-colors">
                        {cert.title}
                      </span>
                      {cert.verificationUrl && (
                        <ExternalLink size={11} className="text-[var(--text-tertiary)] group-hover/cert:text-[var(--accent)] shrink-0 mt-0.5" />
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-[var(--accent)]">
                      {cert.issuer}
                    </span>
                  </Tag>
                )
              })}
            </div>
          </div>

          {/* Right 5 Cols: Conferences, CTF & Community */}
          <div
            className="lg:col-span-5 p-6 rounded-[var(--radius-xl)] border border-[var(--border)] flex flex-col justify-between"
            style={{ background: 'var(--bg-card)' }}
          >
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                  <Award size={15} className="text-[var(--accent)]" />
                  <span>Conferences &amp; CTF</span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                  Activities
                </span>
              </div>

              <div className="space-y-3">
                {activities.map((act) => (
                  <div
                    key={act.id}
                    className="p-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)]"
                    style={{ background: 'var(--bg-elevated)' }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                        {act.title}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)] shrink-0">
                        {act.period}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                      {act.role} · {act.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[11px] text-[var(--text-tertiary)]">
              <span>cOcOn hosted by Kerala Police</span>
              <a
                href="https://cocon.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                <span>cocon.org</span>
                <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Section End Chapter Divider */}
        <div className="section-divider" />
      </div>
    </section>
  )
}
