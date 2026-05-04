import { useEffect, useRef } from 'react'

const ARVRBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particles
    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#a78bfa', '#60a5fa']
    const particles: {
      x: number; y: number; vx: number; vy: number
      size: number; opacity: number; color: string; pulse: number
    }[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.45 + 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
      pulse: Math.random() * Math.PI * 2,
    }))

    // Orbiting rings
    const rings = [
      { cx: 0.75, cy: 0.38, rx: 80, ry: 30, angle: 0, speed: 0.008, color: '#3b82f6' },
      { cx: 0.75, cy: 0.38, rx: 110, ry: 40, angle: Math.PI / 3, speed: -0.006, color: '#8b5cf6' },
      { cx: 0.75, cy: 0.38, rx: 60, ry: 22, angle: Math.PI / 6, speed: 0.012, color: '#06b6d4' },
    ]

    // Floating hexagons
    const hexagons = Array.from({ length: 8 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 30 + 15,
      rotation: Math.random() * Math.PI * 2,
      speed: (Math.random() - 0.5) * 0.01,
      opacity: Math.random() * 0.1 + 0.03,
    }))

    const drawHexagon = (x: number, y: number, size: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i
        i === 0 ? ctx.moveTo(size * Math.cos(a), size * Math.sin(a))
                : ctx.lineTo(size * Math.cos(a), size * Math.sin(a))
      }
      ctx.closePath()
      ctx.strokeStyle = '#6366f1'
      ctx.globalAlpha = opacity
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()
    }

    const drawGrid = (t: number) => {
      const w = canvas.width, h = canvas.height
      const horizon = h * 0.62
      const vanishX = w * 0.75
      ctx.globalAlpha = 0.055
      ctx.strokeStyle = '#6366f1'
      ctx.lineWidth = 0.8
      for (let i = 0; i <= 10; i++) {
        const y = horizon + (h - horizon) * (i / 10)
        const spread = (y - horizon) / (h - horizon)
        ctx.beginPath()
        ctx.moveTo(vanishX - spread * w * 0.8, y)
        ctx.lineTo(vanishX + spread * w * 0.8, y)
        ctx.stroke()
      }
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath()
        ctx.moveTo(vanishX, horizon)
        ctx.lineTo(vanishX + i * w * 0.13, h)
        ctx.stroke()
      }
      // Scan line
      const scanY = horizon + (h - horizon) * (Math.sin(t * 0.5) * 0.5 + 0.5)
      const scanSpread = (scanY - horizon) / (h - horizon)
      ctx.globalAlpha = 0.14
      ctx.strokeStyle = '#06b6d4'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(vanishX - scanSpread * w * 0.8, scanY)
      ctx.lineTo(vanishX + scanSpread * w * 0.8, scanY)
      ctx.stroke()
    }

    const drawDataStreams = (t: number) => {
      const streams = [
        { x: 0.14, speed: 0.8, offset: 0 },
        { x: 0.88, speed: 1.1, offset: 2 },
      ]
      streams.forEach(s => {
        const x = s.x * canvas.width
        for (let i = 0; i < 10; i++) {
          const y = ((t * s.speed * 60 + s.offset * 80 + i * 45) % canvas.height)
          ctx.globalAlpha = Math.sin((i / 10) * Math.PI) * 0.2
          ctx.fillStyle = '#6366f1'
          ctx.font = '11px monospace'
          ctx.fillText(Math.random() > 0.5 ? '1' : '0', x, y)
        }
      })
    }

    const drawRings = (t: number) => {
      rings.forEach(ring => {
        const cx = ring.cx * canvas.width
        const cy = ring.cy * canvas.height
        const segments = 60
        ctx.beginPath()
        for (let i = 0; i <= segments; i++) {
          const a = (i / segments) * Math.PI * 2
          const tilt = Math.sin(t * 0.5 + ring.angle) * 0.3
          const x = cx + ring.rx * Math.cos(a)
          const y = cy + ring.ry * Math.sin(a) * Math.cos(tilt)
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.strokeStyle = ring.color
        ctx.globalAlpha = 0.18
        ctx.lineWidth = 1.2
        ctx.stroke()

        // Orbiting dot
        const dotAngle = t * ring.speed * 100 + ring.angle
        const dotX = cx + ring.rx * Math.cos(dotAngle)
        const dotY = cy + ring.ry * Math.sin(dotAngle)
        ctx.beginPath()
        ctx.arc(dotX, dotY, 3, 0, Math.PI * 2)
        ctx.fillStyle = ring.color
        ctx.globalAlpha = 0.7
        ctx.fill()

        const grd = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, 12)
        grd.addColorStop(0, ring.color + '60')
        grd.addColorStop(1, ring.color + '00')
        ctx.beginPath()
        ctx.arc(dotX, dotY, 12, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.globalAlpha = 1
        ctx.fill()
      })
    }

    const drawHolographic = (t: number) => {
      const cx = canvas.width * 0.75
      const cy = canvas.height * 0.38
      const baseR = 140

      for (let r = 0; r < 3; r++) {
        const radius = baseR + r * 25 + Math.sin(t * 1.5 + r) * 8
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.strokeStyle = '#6366f1'
        ctx.globalAlpha = 0.08
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(t * 0.3)
      ctx.setLineDash([8, 16])
      ctx.beginPath()
      ctx.arc(0, 0, baseR + 55, 0, Math.PI * 2)
      ctx.strokeStyle = '#06b6d4'
      ctx.globalAlpha = 0.18
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-t * 0.2)
      ctx.setLineDash([4, 20])
      ctx.beginPath()
      ctx.arc(0, 0, baseR + 75, 0, Math.PI * 2)
      ctx.strokeStyle = '#8b5cf6'
      ctx.globalAlpha = 0.13
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()

      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60)
      grd.addColorStop(0, 'rgba(99,102,241,0.07)')
      grd.addColorStop(1, 'rgba(99,102,241,0)')
      ctx.beginPath()
      ctx.arc(cx, cy, 60, 0, Math.PI * 2)
      ctx.fillStyle = grd
      ctx.globalAlpha = 1
      ctx.fill()
    }

    const drawParticles = () => {
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.pulse += 0.03
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        const s = p.size + Math.sin(p.pulse) * 0.8
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s * 3)
        grd.addColorStop(0, p.color + 'cc')
        grd.addColorStop(1, p.color + '00')
        ctx.globalAlpha = p.opacity + Math.sin(p.pulse) * 0.08
        ctx.beginPath()
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()
      })

      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.globalAlpha = (1 - dist / 120) * 0.1
            ctx.strokeStyle = '#6366f1'
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.016
      drawGrid(time)
      drawDataStreams(time)
      hexagons.forEach(h => {
        h.rotation += h.speed
        drawHexagon(h.x, h.y, h.size, h.rotation, h.opacity)
      })
      drawHolographic(time)
      drawRings(time)
      drawParticles()
      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0, opacity: 0.8 }}
    />
  )
}

export default ARVRBackground
