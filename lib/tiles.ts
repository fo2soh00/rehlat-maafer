/**
 * Building-block tile art. Port of design-system/tiles/tiles.py (same shapes,
 * palette, pick order and the "1 tile in 8 is gold" rule). Deterministic: the
 * seed string is hashed with FNV-1a (32-bit) into a mulberry32 PRNG, so the
 * same slug always gets the same pattern. Pure function, runs at build time.
 */

export const TILE_COLORS = {
  k: '#070909', // black
  d: '#0B2E29', // deep
  t: '#0E7C6F', // teal
  b: '#2DBBA6', // teal-bright
  m: '#9FD9CE', // mint
  p: '#E7F3F0', // mist
  g: '#C9A86A', // gold (the marker)
} as const
type C = keyof typeof TILE_COLORS

const KINDS = ['q', 'q', 'arc', 'half', 'dot', 'step', 'step', 'plus', 'bars', 'dots', 'brick', 'q', 'half'] as const
type Kind = (typeof KINDS)[number]
const PAL: [C, C][] = [['k', 't'], ['t', 'k'], ['d', 'b'], ['b', 'k'], ['k', 'm'], ['m', 'd'], ['p', 't'], ['d', 'm'], ['t', 'm'], ['k', 'b'], ['p', 'k']]
const GOLD: [C, C][] = [['g', 'k'], ['k', 'g'], ['d', 'g']]

export function fnv1a(str: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

export function mulberry32(a: number): () => number {
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const n2 = (v: number) => Math.round(v * 100) / 100

/** One tile as SVG markup (same geometry as tiles.py `tile()`). */
function tile(x: number, y: number, s: number, kind: Kind, bg: string, fg: string, rot: number, fg2: string): string {
  const cx = x + s / 2, cy = y + s / 2
  const o = [`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${bg}"/>`]
  const tr = rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''
  switch (kind) {
    case 'q':
      o.push(`<path d="M${x} ${y + s}V${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}Z" fill="${fg}"${tr}/>`)
      break
    case 'arc': {
      const r2 = s * 0.55
      o.push(`<path d="M${x} ${y + s}V${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}Z" fill="${fg}"${tr}/>`)
      o.push(`<path d="M${x} ${y + s}V${n2(y + s - r2)}A${n2(r2)} ${n2(r2)} 0 0 1 ${n2(x + r2)} ${y + s}Z" fill="${fg2}"${tr}/>`)
      break
    }
    case 'half':
      o.push(`<path d="M${x} ${y + s}A${s / 2} ${s / 2} 0 0 1 ${x + s} ${y + s}Z" fill="${fg}"${tr}/>`)
      break
    case 'dot':
      o.push(`<circle cx="${cx}" cy="${cy}" r="${n2(s * 0.26)}" fill="${fg}"/>`)
      break
    case 'step': { // stairs, 3 steps
      const u = s / 3
      o.push(`<path d="M${x} ${y + s}V${n2(y + 2 * u)}H${n2(x + u)}V${n2(y + u)}H${n2(x + 2 * u)}V${y}H${x + s}V${y + s}Z" fill="${fg}"${tr}/>`)
      break
    }
    case 'plus': {
      const w = s * 0.24, a = s * 0.32 - w / 2
      o.push(`<path d="M${n2(cx - w / 2)} ${n2(y + s * 0.18)}h${n2(w)}v${n2(a)}h${n2(a)}v${n2(w)}h-${n2(a)}v${n2(a)}h-${n2(w)}v-${n2(a)}h-${n2(a)}v-${n2(w)}h${n2(a)}z" fill="${fg}"/>`)
      break
    }
    case 'bars':
      for (let i = 0; i < 4; i++) o.push(`<rect x="${n2(x + s * 0.2 + i * s * 0.18)}" y="${n2(y + s * 0.18)}" width="${n2(s * 0.09)}" height="${n2(s * 0.64)}" fill="${fg}"${tr}/>`)
      break
    case 'dots':
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
        o.push(`<circle cx="${n2(x + s * (0.25 + 0.25 * i))}" cy="${n2(y + s * (0.25 + 0.25 * j))}" r="${n2(s * 0.06)}" fill="${fg}"/>`)
      break
    case 'brick': {
      const h = s / 4
      for (let r = 0; r < 4; r++) {
        const off = r % 2 === 0 ? 0 : s / 4
        for (let i = -1; i < 3; i++) {
          const bx = x + off + i * s / 2 + 2
          if (bx + s / 2 - 4 <= x || bx >= x + s) continue
          const x0 = Math.max(bx, x), x1 = Math.min(bx + s / 2 - 4, x + s)
          o.push(`<rect x="${n2(x0)}" y="${n2(y + r * h + 2)}" width="${n2(x1 - x0)}" height="${n2(h - 4)}" fill="${fg}" opacity=".9"/>`)
        }
      }
      break
    }
  }
  return o.join('')
}

export interface Mosaic { svg: string; size: number; cols: number; rows: number }

/** Inner SVG markup (no <svg> wrapper) for a cols×rows mosaic of size-`s` tiles. */
export function mosaic(seed: string, cols: number, rows: number, goldEvery = 8, s = 100, skip?: { col: number; row: number }): Mosaic {
  const h = fnv1a(seed)
  const r = mulberry32(h)
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(r() * arr.length)]
  const out: string[] = []
  let n = 0
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      n++
      const kind = pick(KINDS)
      let [bg, fg] = pick(PAL)
      if (n % goldEvery === h % goldEvery) [bg, fg] = pick(GOLD) // about one tile in eight is gold
      const rot = pick([0, 90, 180, 270])
      const fg2 = pick(['k', 'd', 'p'] as C[])
      if (skip && skip.col === i && skip.row === j) continue // slot drawn by the caller (topic icon)
      out.push(tile(i * s, j * s, s, kind, TILE_COLORS[bg], TILE_COLORS[fg], rot, TILE_COLORS[fg2]))
    }
  }
  return { svg: out.join(''), size: s, cols, rows }
}
