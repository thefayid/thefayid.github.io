import { useEffect, useRef } from 'react'

/**
 * Orb definition — each orb is a soft radial light blob drifting slowly.
 */
interface Orb {
  ox: number; oy: number
  ax: number; ay: number
  fx: number; fy: number
  px: number; py: number
  r: number
  opacity: number
  color: { r: number; g: number; b: number }
}

const TAU = Math.PI * 2
const FRAME_INTERVAL_MS = 50 // ~20fps is visually identical for 20-34s orb drift cycles

function makeOrbs(w: number, h: number, isDark: boolean): Orb[] {
  const palette = isDark
    ? [
        { r: 59, g: 130, b: 246 },
        { r: 99, g: 102, b: 241 },
        { r: 14, g: 165, b: 233 },
      ]
    : [
        { r: 99, g: 102, b: 241 },
        { r: 148, g: 163, b: 184 },
        { r: 125, g: 211, b: 252 },
      ]

  const minDim = Math.min(w, h)
  return [
    {
      ox: 0.75, oy: 0.18,
      ax: 0.08, ay: 0.06,
      fx: TAU / 28000, fy: TAU / 22000,
      px: 0, py: Math.PI * 0.6,
      r: minDim * 0.55,
      opacity: isDark ? 0.045 : 0.035,
      color: palette[0]!,
    },
    {
      ox: 0.18, oy: 0.55,
      ax: 0.07, ay: 0.08,
      fx: TAU / 34000, fy: TAU / 26000,
      px: Math.PI * 0.4, py: 0,
      r: minDim * 0.38,
      opacity: isDark ? 0.03 : 0.022,
      color: palette[1]!,
    },
    {
      ox: 0.55, oy: 0.82,
      ax: 0.09, ay: 0.05,
      fx: TAU / 20000, fy: TAU / 31000,
      px: Math.PI, py: Math.PI * 0.3,
      r: minDim * 0.26,
      opacity: isDark ? 0.028 : 0.018,
      color: palette[2]!,
    },
  ]
}

export function useAmbientCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  isDark: boolean,
  disabled: boolean,
) {
  const rafRef = useRef<number | null>(null)
  const orbsRef = useRef<Orb[]>([])
  const startRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Cache layout metrics outside requestAnimationFrame to prevent forced reflows
    let cachedW = canvas.clientWidth || window.innerWidth
    let cachedH = canvas.clientHeight || window.innerHeight
    let scrollProgress = 0
    let lastDrawTime = 0

    const updateScroll = () => {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / docH))
    }

    const resize = () => {
      cachedW = canvas.clientWidth || window.innerWidth
      cachedH = canvas.clientHeight || window.innerHeight
      // Soft radial gradients need zero retina pixel density; 0.5 scale cuts fill work ~9x
      const scale = 0.5
      canvas.width = Math.max(1, Math.floor(cachedW * scale))
      canvas.height = Math.max(1, Math.floor(cachedH * scale))
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      orbsRef.current = makeOrbs(cachedW, cachedH, isDark)
    }

    const renderFrame = (t: number) => {
      const W = cachedW
      const H = cachedH
      const scrollShiftY = (scrollProgress - 0.5) * 0.12 * H

      ctx.clearRect(0, 0, W, H)

      for (let i = 0; i < orbsRef.current.length; i++) {
        const orb = orbsRef.current[i]
        if (!orb) continue

        const cx = (orb.ox + Math.sin(orb.fx * t + orb.px) * orb.ax) * W
        const cy = (orb.oy + Math.cos(orb.fy * t + orb.py) * orb.ay) * H + scrollShiftY

        let { r, g, b } = orb.color
        if (isDark) {
          if (scrollProgress > 0.3 && scrollProgress <= 0.65) {
            r = Math.round(r * 0.8 + 6 * 0.2)
            g = Math.round(g * 0.85 + 182 * 0.15)
            b = Math.round(b * 0.9 + 212 * 0.1)
          } else if (scrollProgress > 0.65) {
            r = Math.round(r * 0.85 + 99 * 0.15)
            g = Math.round(g * 0.85 + 102 * 0.15)
            b = Math.round(b * 0.9 + 241 * 0.1)
          }
        }

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r)
        grad.addColorStop(0, `rgba(${r},${g},${b},${orb.opacity})`)
        grad.addColorStop(0.4, `rgba(${r},${g},${b},${orb.opacity * 0.4})`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)

        ctx.beginPath()
        ctx.arc(cx, cy, orb.r, 0, TAU)
        ctx.fillStyle = grad
        ctx.fill()
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('scroll', updateScroll, { passive: true })
    resize()
    updateScroll()

    const draw = (now: number) => {
      rafRef.current = requestAnimationFrame(draw)

      // Skip background canvas repaints while tab is hidden or a modal overlay is open
      if (document.hidden || document.body.style.overflow === 'hidden') return
      if (now - lastDrawTime < FRAME_INTERVAL_MS) return

      lastDrawTime = now
      if (!startRef.current) startRef.current = now
      renderFrame(now - startRef.current)
    }

    renderFrame(0)
    if (!disabled) {
      rafRef.current = requestAnimationFrame(draw)
    }

    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', updateScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [canvasRef, isDark, disabled])
}
