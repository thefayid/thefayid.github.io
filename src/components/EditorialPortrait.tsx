import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, QrCode, ArrowUpRight } from 'lucide-react'
import fayidPhoto from '@assets/fayid.jpg'
import { siteConfig } from '@data/portfolio'
import { EASE_OUT_EXPO } from '@utils/animations'
import { useReducedMotion } from '@hooks/useReducedMotion'

interface EditorialPortraitProps {
  src?: string
  alt?: string
  className?: string
  caption?: string
  size?: 'sm' | 'md' | 'lg'
  aspectRatio?: string
}

export function EditorialPortrait({
  src = fayidPhoto,
  alt = 'Rahman Fayid PM — Cybersecurity & Systems',
  className = '',
  caption = 'Rahman Fayid PM',
  size = 'md',
  aspectRatio: _aspectRatio,
}: EditorialPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [isJiggling, setIsJiggling] = useState(false)
  const [flipAngle, setFlipAngle] = useState(0)
  const [imgError, setImgError] = useState(false)
  const isInView = useInView(containerRef, { once: true, margin: '-10% 0px' })
  const prefersReduced = useReducedMotion()

  const isBackSide = Math.abs(Math.round(flipAngle / 180)) % 2 !== 0

  const sizeClasses = {
    sm: 'max-w-[180px]',
    md: 'max-w-[205px] sm:max-w-[215px]',
    lg: 'max-w-[240px]',
  }[size]

  const handleFlip = useCallback(() => {
    if (prefersReduced) {
      setFlipAngle((prev) => prev + 180)
      return
    }
    setIsJiggling(true)
    setFlipAngle((prev) => prev + 180)
  }, [prefersReduced])

  // Subtle initial sway once in view
  useEffect(() => {
    if (!isInView || prefersReduced) return undefined
    const timer = setTimeout(() => {
      setIsJiggling(true)
    }, 650)
    return () => clearTimeout(timer)
  }, [isInView, prefersReduced])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isJiggling) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setMousePos({ x, y })
  }

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => {
    setIsHovered(false)
    setMousePos({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={containerRef}
      className={`group/badge relative w-full ${sizeClasses} ${className} flex flex-col items-center select-none`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
    >
      {/* ── Soft Ambient Depth Behind Card ── */}
      <div
        aria-hidden="true"
        className="absolute top-14 -inset-2 rounded-full opacity-20 dark:opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 45%, var(--accent) 0%, transparent 70%)',
          filter: 'blur(32px)',
        }}
      />

      {/* ── Minimal Matte Strap & Metallic Clasp (Smoothly fades out at top) ── */}
      <div className="relative flex flex-col items-center z-20 pointer-events-none -mb-2.5">
        <div
          className="w-3.5 h-8 rounded-t-full"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(15, 23, 42, 0.55) 45%, #0F172A 100%)',
          }}
        />
        <div
          className="w-6 h-2.5 rounded-xs relative z-10 flex items-center justify-center shadow-sm -mt-0.5"
          style={{
            background: 'linear-gradient(180deg, #E2E8F0 0%, #94A3B8 55%, #64748B 100%)',
            border: '1px solid rgba(255, 255, 255, 0.45)',
          }}
        >
          <div className="w-1 h-1 rounded-full bg-slate-200 border border-slate-600" />
        </div>
        <div
          className="w-3.5 h-3.5 rounded-full -mt-0.5 border-2 bg-transparent relative z-0"
          style={{ borderColor: '#64748B' }}
        />
      </div>

      {/* ── Interactive 3D Hanging Card (Click to Flip, Hover to Tilt, Drag to Swing) ── */}
      <motion.div
        drag={!prefersReduced}
        dragSnapToOrigin
        dragElastic={0.35}
        dragConstraints={{ top: -8, bottom: 28, left: -28, right: 28 }}
        onTap={handleFlip}
        onDragEnd={() => {
          if (!prefersReduced) setIsJiggling(true)
        }}
        className="w-full relative z-10 cursor-pointer origin-top"
        title="Click to flip card or drag to swing"
        style={{
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
        }}
        animate={
          prefersReduced
            ? { rotateY: flipAngle }
            : isJiggling
            ? {
                rotateY: [
                  flipAngle - (flipAngle === 0 ? 0 : 180),
                  flipAngle + 14,
                  flipAngle - 9,
                  flipAngle + 4,
                  flipAngle,
                ],
                rotateZ: [0, -10, 8, -5, 2.5, 0],
                rotateX: [0, -6, 5, -2.5, 0],
              }
            : isHovered
            ? {
                rotateY: flipAngle + (isBackSide ? -mousePos.x * 18 : mousePos.x * 18),
                rotateX: -mousePos.y * 14,
                rotateZ: mousePos.x * 4,
              }
            : {
                rotateY: [flipAngle - 2, flipAngle + 2, flipAngle - 2],
                rotateZ: [-1.2, 1.2, -1.2],
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.3 }
            : isJiggling
            ? {
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }
            : isHovered
            ? {
                type: 'spring',
                stiffness: 260,
                damping: 22,
                mass: 0.5,
              }
            : {
                repeat: Infinity,
                duration: 5.5,
                ease: 'easeInOut',
              }
        }
        onAnimationComplete={() => {
          if (isJiggling) setIsJiggling(false)
        }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
      >
        {/* ══ FRONT FACE: Clean Portrait & Core Identity ══ */}
        <div
          className="relative rounded-2xl p-3.5 overflow-hidden transition-shadow duration-300"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            boxShadow: isHovered
              ? '0 22px 44px -12px rgba(15, 23, 42, 0.18), 0 0 0 1px var(--accent-border)'
              : '0 14px 32px -10px rgba(15, 23, 42, 0.10), 0 2px 6px rgba(15, 23, 42, 0.04)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(0deg) translateZ(1px)',
          }}
        >
          {/* Subtle Specular Sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: isHovered && !isBackSide ? 0.28 : 0,
              background: `linear-gradient(${115 + mousePos.x * 40}deg, transparent 25%, rgba(255,255,255,0.4) 50%, transparent 75%)`,
              mixBlendMode: 'overlay',
            }}
          />

          {/* Top Punched Slot */}
          <div className="flex justify-center -mt-1 mb-3">
            <div
              className="w-8 h-1.5 rounded-full border border-[var(--border)] shadow-inner"
              style={{ background: 'var(--bg-elevated)' }}
            />
          </div>

          {/* Portrait Photo */}
          <div
            className="relative aspect-square w-full rounded-xl overflow-hidden border border-[var(--border)] mb-3.5"
            style={{ background: 'var(--bg-elevated)' }}
          >
            {!imgError ? (
              <img
                src={src}
                alt={alt}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--bg-elevated)] text-[var(--accent)]">
                <Shield size={28} className="mb-1.5" />
                <span className="font-display font-extrabold text-lg text-[var(--text-primary)]">RF</span>
              </div>
            )}
          </div>

          {/* Minimal Clean Typography */}
          <div className="text-center space-y-0.5 pb-1">
            <h3 className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight">
              {caption}
            </h3>
            <p className="font-mono text-[11px] text-[var(--accent)] font-semibold">
              Cybersecurity &amp; Systems
            </p>
            <p className="font-mono text-[10px] text-[var(--text-tertiary)] pt-0.5">
              Jain University, Kochi &middot; 2024–27
            </p>
          </div>
        </div>

        {/* ══ BACK FACE: Clean Contact & Quick Links Card ══ */}
        <div
          className="absolute inset-0 rounded-2xl p-4 flex flex-col justify-between overflow-hidden transition-shadow duration-300"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            boxShadow: isHovered
              ? '0 22px 44px -12px rgba(15, 23, 42, 0.18), 0 0 0 1px var(--accent-border)'
              : '0 14px 32px -10px rgba(15, 23, 42, 0.10), 0 2px 6px rgba(15, 23, 42, 0.04)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg) translateZ(1px)',
          }}
        >
          <div>
            {/* Top Punched Slot */}
            <div className="flex justify-center -mt-1.5 mb-3">
              <div
                className="w-8 h-1.5 rounded-full border border-[var(--border)] shadow-inner"
                style={{ background: 'var(--bg-elevated)' }}
              />
            </div>

            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-tertiary)]">
              <span className="font-bold text-[var(--text-primary)]">{siteConfig.name}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Open to Roles</span>
            </div>

            <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center gap-2.5 mb-3">
              <div className="p-1.5 rounded-lg bg-white text-slate-950 shrink-0 shadow-2xs">
                <QrCode size={34} className="text-slate-950" />
              </div>
              <div className="min-w-0 font-mono text-[9.5px] text-[var(--text-secondary)] space-y-0.5">
                <div className="font-bold text-[var(--accent)] truncate">github.com/thefayid</div>
                <div className="truncate">in/rahmanfayid</div>
                <div className="truncate text-[var(--text-tertiary)]">{siteConfig.location}</div>
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-[10px] text-[var(--text-secondary)]">
              <div className="truncate">
                <span className="text-[var(--text-tertiary)]">Email: </span>
                <span className="text-[var(--text-primary)]">{siteConfig.email}</span>
              </div>
              <div className="truncate">
                <span className="text-[var(--text-tertiary)]">Phone: </span>
                <span className="text-[var(--text-primary)]">{siteConfig.phone}</span>
              </div>
            </div>
          </div>

          <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[9.5px] text-[var(--text-tertiary)]">
            <span>SOC · Network · AppSec</span>
            <span className="inline-flex items-center gap-0.5 text-[var(--accent)] font-semibold">
              <span>Flip</span>
              <ArrowUpRight size={10} />
            </span>
          </div>
        </div>
      </motion.div>

      {/* Ultra-subtle hint that appears softly on hover only */}
      <span className="mt-2.5 font-mono text-[10px] text-[var(--text-tertiary)] opacity-0 group-hover/badge:opacity-75 transition-opacity duration-300 pointer-events-none">
        click card to flip
      </span>
    </motion.div>
  )
}
