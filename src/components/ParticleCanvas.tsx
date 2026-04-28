import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

interface ParticleCanvasProps {
  isDark: boolean
}

const CONNECT_DIST = 120
const REPEL_DIST = 100
const REPEL_FORCE = 2.5
const LINE_OPACITY_MAX = 0.45

export default function ParticleCanvas({ isDark }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // isDark ref so animation loop always reads latest value without re-init
  const isDarkRef = useRef(isDark)
  useEffect(() => { isDarkRef.current = isDark }, [isDark])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isMobile = () => window.innerWidth < 768
    let particles: Particle[] = []
    let rafId = 0
    let running = true
    const mouse = { x: -9999, y: -9999 }

    function resize() {
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    function initParticles() {
      if (!canvas) return
      const count = isMobile() ? 40 : 80
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: 1 + Math.random() * 1.5,
      }))
    }

    function getAccentColor() {
      return getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim()
    }

    function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
      const clean = hex.replace('#', '')
      if (clean.length !== 6) return null
      return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16),
      }
    }

    function draw() {
      if (!canvas || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const accent = getAccentColor()
      const rgb = hexToRgb(accent)
      const base = rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : '170, 59, 255'

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Mouse repulsion
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < REPEL_DIST && dist > 0) {
          const force = (REPEL_DIST - dist) / REPEL_DIST
          p.vx += (dx / dist) * force * REPEL_FORCE * 0.05
          p.vy += (dy / dist) * force * REPEL_FORCE * 0.05
        }

        // Speed cap
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 2) {
          p.vx = (p.vx / speed) * 2
          p.vy = (p.vy / speed) * 2
        }

        // Move
        p.x += p.vx
        p.y += p.vy

        // Edge bounce
        if (p.x < 0) { p.x = 0; p.vx *= -1 }
        if (p.x > canvas.width) { p.x = canvas.width; p.vx *= -1 }
        if (p.y < 0) { p.y = 0; p.vy *= -1 }
        if (p.y > canvas.height) { p.y = canvas.height; p.vy *= -1 }

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${base}, 0.7)`
        ctx.fill()

        // Draw connection lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const ldx = p.x - q.x
          const ldy = p.y - q.y
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy)
          if (ldist < CONNECT_DIST) {
            const opacity = (1 - ldist / CONNECT_DIST) * LINE_OPACITY_MAX
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(${base}, ${opacity})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
    }

    function loop() {
      if (!running) return
      draw()
      rafId = requestAnimationFrame(loop)
    }

    // ResizeObserver — sync canvas size on viewport change
    const resizeObserver = new ResizeObserver(() => {
      resize()
      initParticles()
    })
    resizeObserver.observe(document.documentElement)

    // IntersectionObserver — pause RAF when canvas off-screen
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          running = true
          loop()
        } else {
          running = false
          cancelAnimationFrame(rafId)
        }
      },
      { threshold: 0 },
    )
    intersectionObserver.observe(canvas)

    // Mouse repulsion listener
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', onMouseMove)

    // Initial setup
    resize()
    initParticles()
    loop()

    return () => {
      running = false
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
}
