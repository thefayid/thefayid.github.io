import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2, Info, Terminal, Lock, Star, GitCommitHorizontal } from 'lucide-react'
import { projectsData, type ProjectItem } from '@data/projects'
import { Reveal, SectionLabel } from '@components/ui'
import { ProjectDetailOverlay } from '@components/ProjectDetailOverlay'
import { ProjectVisualArtwork } from '@components/ProjectVisualArtworks'
import { useProjectRouting } from '@hooks/useProjectRouting'
import { useGitHubStats, getRepoNameFromUrl, formatShortDate, type GitHubRepoMeta } from '@hooks/useGitHubStats'
import { fadeUp, EASE_OUT_EXPO } from '@utils/animations'

interface ProjectCardProps {
  project: ProjectItem
  idx: number
  openProject: (slug: string) => void
  repoMeta?: GitHubRepoMeta | undefined
}

function ProjectCard({ project, idx, openProject, repoMeta }: ProjectCardProps) {
  const isEven = idx % 2 === 0
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <motion.div
      ref={cardRef}
      className="project-card-item group"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Artwork Showcase Column */}
        <div
          data-cursor="view"
          className={`lg:col-span-7 cursor-pointer ${
            isEven ? 'lg:order-1' : 'lg:order-2'
          }`}
          onClick={() => openProject(project.slug)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-6% 0px' }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="transform transition-transform duration-500 group-hover:scale-[1.015]"
          >
            <ProjectVisualArtwork slug={project.slug} />
          </motion.div>
        </div>

        {/* Content & Details Column */}
        <div
          className={`lg:col-span-5 flex flex-col justify-center space-y-5 ${
            isEven ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            {/* Project Number & Category Header */}
            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              <span className="font-mono text-sm font-bold text-[var(--accent)] tracking-wider">
                // {project.index}
              </span>
              <span
                className="type-label text-[10px] px-3 py-1 rounded-full border border-[var(--border)] uppercase"
                style={{
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                }}
              >
                {project.category}
              </span>

              {repoMeta && (
                <span className="ml-auto inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-tertiary)]">
                  {repoMeta.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-amber-500 font-semibold">
                      <Star size={11} className="fill-current" />
                      {repoMeta.stars}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <GitCommitHorizontal size={12} className="text-[var(--accent)]" />
                    {formatShortDate(repoMeta.pushedAt)}
                  </span>
                </span>
              )}
            </div>

            {/* Project Title */}
            <h3
              onClick={() => openProject(project.slug)}
              className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] leading-[1.2] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
            >
              {project.name}
            </h3>

            {/* Short Description */}
            <p className="type-body text-sm sm:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
              {project.shortDescription}
            </p>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Actions Row */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              onClick={() => openProject(project.slug)}
              className="btn btn-primary btn-md inline-flex items-center gap-2 cursor-pointer text-xs"
              style={{
                background: 'var(--accent)',
                color: '#ffffff',
                boxShadow: 'var(--glow-accent)',
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Info size={14} />
              <span>Inspect Dossier</span>
            </motion.button>

            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-md inline-flex items-center gap-2 cursor-pointer text-xs"
                aria-label={`Open ${project.name} repository on GitHub`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FolderGit2 size={14} />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="opacity-75" />
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Work() {
  const { activeProject, openProject, closeProject } = useProjectRouting()
  const { repoMap, publicCount } = useGitHubStats()

  const flagshipProjects = projectsData.filter((p) => !p.isPrivateRepo)
  const privateProjects = projectsData.filter((p) => p.isPrivateRepo)

  return (
    <>
      <section id="projects" data-section="projects" className="section-wrapper">
        <div className="container-site relative z-10">
          {/* ── Section Header ── */}
          <Reveal className="section-header-spacing flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.div variants={fadeUp}>
                <SectionLabel className="mb-2.5">02 // Selected Projects</SectionLabel>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="type-display-md"
                style={{ color: 'var(--text-primary)' }}
              >
                Security &amp; Systems Engineering
              </motion.h2>
            </div>

            <motion.a
              variants={fadeUp}
              href="https://github.com/thefayid"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-[var(--border)] hover:border-[var(--accent-border)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors self-start md:self-auto"
              style={{ background: 'var(--bg-card)' }}
            >
              <Terminal size={13} className="text-[var(--accent)]" />
              <span>{publicCount} Public GitHub Repos</span>
              <ArrowUpRight size={12} className="text-[var(--accent)]" />
            </motion.a>
          </Reveal>

          {/* ── Core Flagship Project Showcase ── */}
          <div className="projects-showcase-list">
            {flagshipProjects.map((project, idx) => {
              const repoName = getRepoNameFromUrl(project.githubUrl)
              const meta = repoName ? repoMap[repoName] : undefined
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  idx={idx}
                  openProject={openProject}
                  repoMeta={meta}
                />
              )
            })}
          </div>

          {/* ── Compact Row for Private-Source Production Software (PantherPOS) ── */}
          {privateProjects.length > 0 && (
            <div className="mt-10 space-y-4">
              {privateProjects.map((project) => {
                const relName = getRepoNameFromUrl(project.releaseUrl)
                const relMeta = relName ? repoMap[relName] : undefined
                return (
                  <motion.div
                    key={project.id}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="p-5 sm:p-6 rounded-[var(--radius-xl)] border border-[var(--border)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    style={{ background: 'var(--bg-card)' }}
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[var(--accent)]">
                          // {project.index}
                        </span>
                        <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                          {project.name}
                        </h3>
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border border-[var(--border)] text-[var(--text-tertiary)]"
                          style={{ background: 'var(--bg-elevated)' }}
                        >
                          <Lock size={10} />
                          <span>Private Source</span>
                        </span>
                        {relMeta && (
                          <span className="font-mono text-[10px] text-[var(--text-tertiary)]">
                            · Release pushed {formatShortDate(relMeta.pushedAt)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => openProject(project.slug)}
                        className="btn btn-outline btn-sm inline-flex items-center gap-1.5 font-mono text-xs cursor-pointer"
                      >
                        <Info size={13} />
                        <span>Dossier</span>
                      </button>

                      {project.releaseUrl && (
                        <a
                          href={project.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm inline-flex items-center gap-1.5 font-mono text-xs"
                          style={{ background: 'var(--accent)', color: '#ffffff' }}
                        >
                          <FolderGit2 size={13} />
                          <span>Public Releases</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Section End Chapter Divider */}
          <div className="section-divider" />
        </div>
      </section>

      {/* ── Full-Screen Project Detail Overlay ── */}
      <ProjectDetailOverlay
        project={activeProject}
        onClose={closeProject}
        onNavigate={openProject}
      />
    </>
  )
}
