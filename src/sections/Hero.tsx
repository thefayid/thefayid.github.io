import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  FolderGit2,
} from 'lucide-react'
import { siteConfig, socialLinks } from '@data/portfolio'
import { EASE_OUT_EXPO } from '@utils/animations'
import { EditorialPortrait } from '@components/EditorialPortrait'
import { Magnetic } from '@components/CustomCursor'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE_LINE_1 = 'Defensive security.'.split(' ')
const HEADLINE_LINE_2 = 'Engineered from the packet up.'.split(' ')

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)

  // Subtle parallax scrub on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.to(headlineRef.current, {
        y: -36,
        opacity: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      gsap.to(portraitRef.current, {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.4,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Smooth cursor spotlight within hero bounds
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const section = sectionRef.current
    const spotlight = spotlightRef.current
    if (!section || !spotlight) return

    let raf: number | null = null
    let tx = -999
    let ty = -999
    let cx = -999
    let cy = -999

    const stopLoop = () => {
      if (raf !== null) {
        cancelAnimationFrame(raf)
        raf = null
      }
    }

    const tick = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      spotlight.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`

      if (Math.abs(tx - cx) < 0.5 && Math.abs(ty - cy) < 0.5) {
        stopLoop()
        return
      }
      raf = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (raf === null) {
        raf = requestAnimationFrame(tick)
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      tx = e.clientX - rect.left
      ty = e.clientY - rect.top
      if (cx === -999) {
        cx = tx
        cy = ty
      }
      startLoop()
    }

    const onMouseLeave = () => {
      tx = -999
      ty = -999
      stopLoop()
      spotlight.style.transform = 'translate3d(-999px, -999px, 0)'
    }

    section.addEventListener('mousemove', onMouseMove, { passive: true })
    section.addEventListener('mouseleave', onMouseLeave, { passive: true })

    return () => {
      section.removeEventListener('mousemove', onMouseMove)
      section.removeEventListener('mouseleave', onMouseLeave)
      stopLoop()
    }
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const offset = 110
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      data-section="home"
      className="relative min-h-[min(86svh,680px)] w-full flex flex-col justify-between overflow-hidden select-none"
      style={{
        background: 'transparent',
        paddingTop: 'clamp(4.75rem, 8vh, 5.75rem)',
        paddingBottom: 'clamp(1.5rem, 3vh, 2.25rem)',
      }}
    >
      {/* ── Ambient Radial Lighting Layer ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse 65% 50% at 50% -10%, rgba(59, 130, 246, 0.10) 0%, transparent 65%),
            radial-gradient(ellipse 45% 40% at 85% 45%, rgba(59, 130, 246, 0.04) 0%, transparent 60%)
          `,
        }}
      />

      {/* ── Interactive Cursor Spotlight ── */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[550px] h-[550px] rounded-full z-[1]"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)',
          willChange: 'transform',
        }}
      />

      {/* ── Main Container ── */}
      <div className="container-site relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left / Primary Column */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            {/* Quiet Grounded Eyebrow */}
            <motion.div
              className="flex items-center gap-2 mb-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-tertiary)]"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span className="text-[var(--text-primary)] font-semibold">{siteConfig.name}</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{siteConfig.location}</span>
            </motion.div>

            {/* Primary Headline */}
            <h1
              ref={headlineRef}
              className="font-display font-extrabold text-[var(--text-primary)]"
              style={{
                fontSize: 'clamp(1.85rem, 3.8vw, 3.35rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
              }}
              aria-label="Defensive security. Engineered from the packet up."
            >
              {/* Line 1 */}
              <span className="block overflow-hidden pb-1">
                {HEADLINE_LINE_1.map((word, i) => (
                  <span
                    key={`l1-${i}`}
                    style={{
                      display: 'inline-block',
                      marginRight: i < HEADLINE_LINE_1.length - 1 ? '0.28em' : '0',
                    }}
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: '110%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        ease: EASE_OUT_EXPO,
                        delay: 0.15 + i * 0.05,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>

              {/* Line 2 */}
              <span className="block overflow-hidden pb-1 mt-1 sm:mt-1.5">
                {HEADLINE_LINE_2.map((word, i) => {
                  const isHighlight = word.toLowerCase().includes('packet') || word.toLowerCase().includes('up')
                  return (
                    <span
                      key={`l2-${i}`}
                      style={{
                        display: 'inline-block',
                        marginRight: i < HEADLINE_LINE_2.length - 1 ? '0.28em' : '0',
                      }}
                    >
                      <motion.span
                        className={`inline-block ${
                          isHighlight ? 'text-[var(--accent)] font-black' : ''
                        }`}
                        initial={{ y: '110%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.85,
                          ease: EASE_OUT_EXPO,
                          delay: 0.35 + i * 0.05,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  )
                })}
              </span>
            </h1>

            {/* Direct Credential-Backed Summary */}
            <motion.p
              className="type-body text-sm sm:text-base text-[var(--text-secondary)] font-normal leading-relaxed max-w-xl mt-4 sm:mt-5"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay: 0.55 }}
            >
              {siteConfig.introduction}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              className="flex flex-wrap items-center gap-3 mt-6 sm:mt-7"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay: 0.7 }}
            >
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="btn btn-primary btn-md inline-flex items-center gap-2 group cursor-pointer"
                  style={{
                    background: 'var(--accent)',
                    color: '#ffffff',
                  }}
                >
                  <FolderGit2 size={15} />
                  <span>Explore Projects</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="btn btn-outline btn-md inline-flex items-center gap-2 cursor-pointer"
                >
                  <Mail size={15} />
                  <span>Get in Touch</span>
                </button>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Column: Minimal Interactive Hanging Card */}
          <div ref={portraitRef} className="lg:col-span-4 flex items-center justify-center lg:justify-end">
            <EditorialPortrait
              size="md"
              caption={siteConfig.name}
            />
          </div>
        </div>
      </div>

      {/* ── Bottom Strip: Social Links & Scroll Cue ── */}
      <div className="container-site relative z-10 pt-5 sm:pt-6 border-t border-[var(--border-subtle)]">
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
        >
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--text-tertiary)] hidden xs:inline">
              Links:
            </span>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200"
              >
                <span>{social.label}</span>
                <ArrowUpRight
                  size={12}
                  className="opacity-50 group-hover:opacity-100 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTo('experience')}
            aria-label="Scroll to experience section"
            className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors duration-200 cursor-pointer"
          >
            <span>Scroll to explore</span>
            <span
              className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center transition-all duration-300 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] group-hover:translate-y-1"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <ArrowDown size={13} className="transition-transform group-hover:translate-y-0.5" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
