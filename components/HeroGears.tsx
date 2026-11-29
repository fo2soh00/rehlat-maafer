'use client'
import { useEffect, useRef } from 'react'

/**
 * The home hero's 4-gear meshed cluster (ported from the Gear Up mockup).
 * Gears slide in one after another, then turn continuously, meshed by tooth
 * ratio. The light stays fixed: teeth and tick rotate, the face gradients
 * counter-rotate. Under reduced motion the cluster is drawn still.
 * The SVG is built on the client; the server ships an empty, sized box.
 */

const NS = 'http://www.w3.org/2000/svg'
type Attrs = Record<string, string | number>
const el = (t: string, a: Attrs, p?: Element) => {
  const e = document.createElementNS(NS, t)
  for (const k in a) e.setAttribute(k, String(a[k]))
  if (p) p.appendChild(e)
  return e
}

function gearPath(n: number, r: number, m: number) {
  const rt = r + m, rr = r - 1.25 * m, s = (Math.PI * 2) / n
  const P = (R: number, a: number) => `${(R * Math.cos(a)).toFixed(2)} ${(R * Math.sin(a)).toFixed(2)}`
  let d = ''
  for (let k = 0; k < n; k++) {
    const c = k * s
    d += (k ? 'L' : 'M') + P(rr, c - s * 0.5) + 'L' + P(rr, c - s * 0.27) + 'L' + P(rt, c - s * 0.15) + 'L' + P(rt, c + s * 0.15) + 'L' + P(rr, c + s * 0.27)
  }
  return d + 'Z'
}

const FACES = {
  big:  ['#2FA894', '#0E7C6F', '#08544B', '#1A8F7F'],
  med:  ['#4FD3C0', '#14A08F', '#0B6E62', '#2CB8A5'],
  sage: ['#9CC2B8', '#5E8F84', '#3C655C', '#7FAFA3'],
  gold: ['#F1DFAE', '#D8B977', '#B88F48', '#E9D29A'],
}
const TICK = { big: '#45D1BE', med: '#B5F0E6', sage: '#E7EEEC', gold: '#070909' }

interface Spec { n: number; parent?: number; theta?: number; face: keyof typeof FACES }
const SPEC: Spec[] = [
  { n: 24, face: 'big' },
  { n: 15, parent: 0, theta: -31, face: 'med' },
  { n: 12, parent: 0, theta: 43.56, face: 'sage' },
  { n: 13, parent: 1, theta: 70.3036, face: 'gold' },
]

interface Gear {
  n: number; r: number; outer: Element; spins: Element[]; grads: Element[]
  angle: number; mx: number; my: number; k: number; th: number; p?: Gear
}

export default function HeroGears() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    while (svg.firstChild) svg.removeChild(svg.firstChild)
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const M = 9.2
    const id = 'hg' + Math.random().toString(36).slice(2, 7)

    const defs = el('defs', {}, svg)
    const f = el('filter', { id: `${id}-sh`, x: '-30%', y: '-30%', width: '160%', height: '170%', 'color-interpolation-filters': 'sRGB' }, defs)
    el('feDropShadow', { dx: 0, dy: 7, stdDeviation: 3.5, 'flood-color': '#000', 'flood-opacity': 0.7 }, f)
    const hub = el('radialGradient', { id: `${id}-hub`, cx: '.38', cy: '.32', r: '.75' }, defs)
    el('stop', { offset: '0', 'stop-color': '#2A2F2F' }, hub); el('stop', { offset: '1', 'stop-color': '#050606' }, hub)
    const dot = el('linearGradient', { id: `${id}-dot`, x1: 0, y1: 0, x2: 1, y2: 1 }, defs)
    ;[['0', '#F1DFAE'], ['.38', '#D8B977'], ['.7', '#B88F48'], ['1', '#E9D29A']].forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, dot))

    const gears: Gear[] = SPEC.map((s, gi) => {
      const r = (M * s.n) / 2, rt = r + M, d = gearPath(s.n, r, M), gid = `${id}-${gi}`
      const face = FACES[s.face]
      const fg = el('linearGradient', { id: `${gid}-f`, gradientUnits: 'userSpaceOnUse', x1: -rt, y1: -rt, x2: rt, y2: rt }, defs)
      ;['0', '.35', '.7', '1'].forEach((o, i) => el('stop', { offset: o, 'stop-color': face[i] }, fg))
      const sh = el('radialGradient', { id: `${gid}-s`, gradientUnits: 'userSpaceOnUse', cx: -0.4 * rt, cy: -0.5 * rt, r: rt }, defs)
      el('stop', { offset: '0', 'stop-color': '#fff', 'stop-opacity': '.35' }, sh); el('stop', { offset: '.5', 'stop-color': '#fff', 'stop-opacity': '0' }, sh)
      const outer = el('g', {}, svg), lit = el('g', { filter: `url(#${id}-sh)` }, outer)
      const lo = el('g', { transform: 'translate(1 1.5)' }, lit), loS = el('g', {}, lo)
      el('path', { d, fill: 'none', stroke: '#000', 'stroke-opacity': 0.35, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, loS)
      const hi = el('g', { transform: 'translate(-1 -1)' }, lit), hiS = el('g', {}, hi)
      el('path', { d, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.28, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, hiS)
      const fs = el('g', {}, lit)
      el('path', { d, fill: `url(#${gid}-f)` }, fs); el('path', { d, fill: `url(#${gid}-s)` }, fs)
      el('circle', { r: r * 0.62, fill: 'none', stroke: '#000', 'stroke-opacity': 0.28, 'stroke-width': Math.max(2, M * 0.7) }, lit)
      el('circle', { cx: -1, cy: -1, r: r * 0.62, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.22, 'stroke-width': 1.5 }, lit)
      const ts = el('g', {}, lit)
      el('line', { x1: 0, y1: -r * 0.25, x2: 0, y2: -r * 0.58, 'stroke-width': Math.max(1.5, M * 0.35), 'stroke-linecap': 'round', stroke: TICK[s.face] }, ts)
      el('circle', { r: r * 0.24, fill: `url(#${id}-hub)`, stroke: '#000', 'stroke-width': 1.5 }, lit)
      el('circle', { r: r * 0.09, fill: `url(#${id}-dot)` }, lit)
      return { n: s.n, r, outer, spins: [loS, hiS, fs, ts], grads: [fg, sh], angle: 0, mx: 0, my: 0, k: 1, th: 0 }
    })

    gears.forEach((g, i) => {
      const s = SPEC[i]
      if (s.parent == null) { g.mx = -34; g.my = -12; g.k = 1; return }
      const p = gears[s.parent], th = ((s.theta as number) * Math.PI) / 180
      g.th = th; g.p = p; g.k = (-p.k * p.n) / g.n
      g.mx = p.mx + Math.cos(th) * (p.r + g.r)
      g.my = p.my + Math.sin(th) * (p.r + g.r)
    })

    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9
    gears.forEach(g => {
      const R = g.r + M * 1.2
      x0 = Math.min(x0, g.mx - R); y0 = Math.min(y0, g.my - R)
      x1 = Math.max(x1, g.mx + R); y1 = Math.max(y1, g.my + R)
    })
    const pad = 22, sz = Math.max(x1 - x0 + 2 * pad, y1 - y0 + 2 * pad)
    svg.setAttribute('viewBox', `${(x0 + x1) / 2 - sz / 2} ${(y0 + y1) / 2 - sz / 2} ${sz} ${sz}`)

    const setAngle = (g: Gear, a: number) => {
      g.angle = a
      const deg = (a * 180) / Math.PI
      g.spins.forEach(s => s.setAttribute('transform', `rotate(${deg})`))
      g.grads.forEach(gr => gr.setAttribute('gradientTransform', `rotate(${-deg})`))
    }
    const mesh = (g: Gear) => g.th + Math.PI + Math.PI / g.n - ((g.p as Gear).angle - g.th) * (g.p as Gear).n / g.n

    let raf = 0
    const t0 = performance.now()
    const frame = (t: number) => {
      const sec = (t - t0) / 1000
      gears.forEach((g, i) => {
        const delay = 0.15 + i * 0.15
        const p = RM ? 1 : Math.min(1, Math.max(0, (sec - delay) / 0.8))
        const e = 1 - Math.pow(1 - p, 3)
        const ux = g.mx || 0.0001, uy = g.my || 0.0001, len = Math.hypot(ux, uy) || 1, off = (1 - e) * 60
        g.outer.setAttribute('transform', `translate(${g.mx + (ux / len) * off} ${g.my + (uy / len) * off}) scale(${0.85 + 0.15 * e})`)
        ;(g.outer as SVGGElement).style.opacity = String(e)
      })
      setAngle(gears[0], RM ? 0 : sec * 0.32)
      for (let i = 1; i < gears.length; i++) setAngle(gears[i], mesh(gears[i]))
      if (!RM && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const onVis = () => { if (!RM && !document.hidden) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame) } }
    raf = requestAnimationFrame(frame)
    document.addEventListener('visibilitychange', onVis)
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis) }
  }, [])

  return <svg ref={ref} className="hero-gears" viewBox="-170 -170 340 340" aria-hidden="true" focusable="false" />
}
