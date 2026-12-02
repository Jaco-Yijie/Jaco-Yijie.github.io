import { useEffect, useRef } from 'react'

const strands = 92
const samples = 112
const tau = Math.PI * 2

// Each surface uses the same strand topology so a scene change can morph point by point.
function makeSurface(scene: number) {
  const vertices = new Float32Array(strands * (samples + 1) * 3)
  let index = 0
  for (let line = 0; line < strands; line++) {
    const v = line / (strands - 1) * 2 - 1
    for (let sample = 0; sample <= samples; sample++) {
      const u = sample / samples * tau
      const twist = u * 1.5 + .6
      const radius = .7 + .32 * v * Math.cos(twist)
      if (scene === 0) {
        vertices[index++] = radius * Math.cos(u)
        vertices[index++] = radius * Math.sin(u) * .84
        vertices[index++] = .45 * Math.sin(2 * u) + .41 * v * Math.sin(twist)
      } else if (scene === 1) {
        vertices[index++] = (u / Math.PI - 1) * 1.08
        vertices[index++] = .44 * Math.sin(u * 1.55 + v * 1.9) + v * .28
        vertices[index++] = .38 * Math.cos(u * 1.5 - v * 1.2)
      } else {
        const latitude = v * 1.51
        const r = Math.cos(latitude) * (.84 + .1 * Math.sin(3 * u + latitude * 2))
        vertices[index++] = r * Math.cos(u)
        vertices[index++] = .9 * Math.sin(latitude)
        vertices[index++] = r * Math.sin(u)
      }
    }
  }
  return vertices
}

const palettes = [
  ['#95e6ff', '#b799ff', '#ffadca'],
  ['#64ffe1', '#79b7ff', '#ebf9af'],
  ['#ffb174', '#fb8eac', '#edd2ff'],
]

export function KineticArt({ scene, moving }: { scene: number; moving: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const update = useRef<((scene: number, moving: boolean) => void) | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const surfaces = [0, 1, 2].map(makeSurface)
    const weights = [1, 0, 0]
    let selected = 0, animate = false, visible = false
    let frame = 0, last = 0, time = .8
    let targetX = 0, targetY = 0, xAngle = 0, yAngle = 0
    let width = 0, height = 0

    function draw(now: number) {
      frame = 0
      if (!canvas || !ctx || !width || !height) return
      const running = animate && visible && !document.hidden
      const delta = last ? Math.min((now - last) / 1000, .06) : 1 / 30
      last = now
      if (running) time += delta
      const mix = running ? 1 - Math.exp(-5 * delta) : 1
      for (let i = 0; i < 3; i++) weights[i] += ((selected === i ? 1 : 0) - weights[i]) * mix
      xAngle += (targetX - xAngle) * mix
      yAngle += (targetY - yAngle) * mix
      const yaw = -.43 + Math.sin(time * .26) * .44 + xAngle * .38
      const pitch = -.32 + Math.cos(time * .18) * .22 + yAngle * .27
      const scale = Math.min(width * .43, height * .44)
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
      ctx.clearRect(0, 0, width, height)
      const ink = ctx.createLinearGradient(width * .1, height * .8, width * .9, height * .15)
      palettes[selected].forEach((color, i) => ink.addColorStop(i / 2, color))
      ctx.strokeStyle = ink
      for (let line = 0; line < strands; line++) {
        ctx.beginPath()
        ctx.globalAlpha = .35 + .62 * (.5 + .5 * Math.cos(line / strands * tau + time * .35))
        ctx.lineWidth = line % 9 === 0 ? 1.6 : .9
        for (let sample = 0; sample <= samples; sample++) {
          const i = (line * (samples + 1) + sample) * 3
          const a = surfaces[0], b = surfaces[1], c = surfaces[2]
          const x = a[i] * weights[0] + b[i] * weights[1] + c[i] * weights[2]
          const y = a[i+1] * weights[0] + b[i+1] * weights[1] + c[i+1] * weights[2]
          const z = a[i+2] * weights[0] + b[i+2] * weights[1] + c[i+2] * weights[2]
          const depth = z * cy - x * sy
          const perspective = scale / (1 - .15 * (depth * cp + y * sp))
          const px = width / 2 + (x * cy + z * sy) * perspective
          const py = height / 2 - (y * cp - depth * sp) * perspective
          if (!sample) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      if (running) frame = requestAnimationFrame(draw)
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      if (!document.hidden) frame = requestAnimationFrame(draw)
    }
    update.current = (next, enabled) => { selected = next; animate = enabled; refresh() }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      refresh()
    })
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh() })
    function move(e: PointerEvent) {
      if (!animate || e.pointerType === 'touch' || !canvas) return
      const rect = canvas.getBoundingClientRect()
      targetX = (e.clientX - rect.left) / rect.width * 2 - 1
      targetY = (e.clientY - rect.top) / rect.height * 2 - 1
    }
    function reset() { targetX = 0; targetY = 0 }
    resize.observe(canvas)
    observer.observe(canvas)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', refresh)
      update.current = null
    }
  }, [])
  useEffect(() => { update.current?.(scene, moving) }, [scene, moving])
  return <canvas className="kinetic-art" ref={canvasRef} aria-hidden="true" />
}
