/**
 * Topic icons for designed covers (Gear Up theme). 120×120 line art:
 * teal-bright round strokes (.ln, drawn in via pathLength=1), one teal-gradient
 * solid (.fl) and one gold-gradient dot (.gd). Gradient ids come from useId()
 * so the same icon can appear several times on a page.
 *
 * Which icon an article gets: front matter `icon:`, else ICON_BY_SLUG, else
 * the pillar default. Article files are never edited to add `icon:`.
 */
import { useId } from 'react'

export const ICON_KEYS = ["exec","culture","dna","cash","axes","layers","window","start","outputs","alone","leave","bubble","hire","bias","target","bubbleq","deeper","decide"] as const
export type IconKey = (typeof ICON_KEYS)[number]

export const ICON_BY_SLUG: Record<string, IconKey> = {
  '2026-09-06-execution-layer':            'exec',
  '2026-09-06-culture-span-of-control':    'culture',
  '2026-09-06-accountability-in-the-dna':  'dna',
  '2026-09-05-capital-is-not-the-cause':   'cash',
  '2026-08-28-crm-behaviour-segments':     'axes',
  '2026-08-25-information-layer-results':  'layers',
  '2026-08-18-conversion-window':          'window',
  '2026-08-15-ai-application':             'start',
  '2026-08-07-the-orchasterator':          'outputs',
  '2026-08-01-founder-loneliness':         'alone',
  '2026-08-01-first-employee-leaves':      'leave',
  '2026-07-30-when-bubble-explode':        'bubble',
  '2026-07-26-el-tawzeef':                 'hire',
  '2026-07-25-hal-anta-biased':            'bias',
  '2026-07-24-la-teseq-fe-arqamak':        'target',
  '2026-07-16-al-zaka-al-istinaii-foqaaa': 'bubbleq',
  '2026-07-15-koll-ma-nezelt-a3ma2':       'deeper',
  '2026-06-02-ai-w-alqarar':               'decide',
}

/** Default for a future article with no `icon:` and no slug entry. */
export const ICON_BY_PILLAR: Record<string, IconKey> = {
  'ذكاء اصطناعي': 'start',
  'بناء':          'layers',
  'قيادة':         'dna',
}

export function iconFor(slug: string, tag: string, icon?: string): IconKey {
  if (icon && (ICON_KEYS as readonly string[]).includes(icon)) return icon as IconKey
  return ICON_BY_SLUG[slug] ?? ICON_BY_PILLAR[tag] ?? 'start'
}

type Shape = [tag: string, attrs: Record<string, string | number>]

/* Drawings copied from ICONS in mockups/blog-gear-up-mockup.html. */
const ICONS: Record<IconKey, Shape[]> = {
  exec: [
    ['rect', { "className": "ln", "x": 14, "y": 22, "width": 26, "height": 20, "rx": 5 }],
    ['rect', { "className": "ln", "x": 80, "y": 22, "width": 26, "height": 20, "rx": 5 }],
    ['rect', { "className": "fl", "x": 47, "y": 78, "width": 26, "height": 20, "rx": 5 }],
    ['path', { "className": "ln", "d": "M40 32h40M93 42v18H60v18M27 42v18h33" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 60, "r": 5 }],
  ],
  culture: [
    ['rect', { "className": "ln", "x": 34, "y": 12, "width": 52, "height": 96, "rx": 4 }],
    ['path', { "className": "ln", "d": "M34 30h52M34 48h52M34 66h52M34 84h52" }],
    ['rect', { "className": "fl", "x": 38, "y": 14, "width": 44, "height": 14, "rx": 2 }],
    ['path', { "className": "ln", "d": "M54 108V94h12v14" }],
    ['circle', { "className": "gd", "cx": 96, "cy": 21, "r": 5 }],
  ],
  dna: [
    ['path', { "className": "ln", "d": "M40 12c0 24 40 24 40 48s-40 24-40 48" }],
    ['path', { "className": "ln", "d": "M80 12c0 24-40 24-40 48s40 24 40 48" }],
    ['path', { "className": "ln", "d": "M46 26h28M46 94h28" }],
    ['path', { "className": "fl-s", "d": "M50 60h20" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 60, "r": 5 }],
  ],
  cash: [
    ['path', { "className": "ln", "d": "M14 100h92" }],
    ['rect', { "className": "fl", "x": 20, "y": 30, "width": 16, "height": 70, "rx": 3 }],
    ['rect', { "className": "ln", "x": 44, "y": 50, "width": 16, "height": 50, "rx": 3 }],
    ['rect', { "className": "ln", "x": 68, "y": 72, "width": 16, "height": 28, "rx": 3 }],
    ['path', { "className": "ln", "d": "M92 92v8" }],
    ['circle', { "className": "gd", "cx": 100, "cy": 24, "r": 8 }],
    ['path', { "className": "ln", "d": "M100 36v40", "strokeDasharray": "4 6" }],
  ],
  axes: [
    ['path', { "className": "ln", "d": "M20 14v86h88" }],
    ['path', { "className": "ln", "d": "M64 14v86M20 57h88", "strokeDasharray": "3 6" }],
    ['circle', { "className": "fl", "cx": 40, "cy": 36, "r": 6 }],
    ['circle', { "className": "ln", "cx": 86, "cy": 32, "r": 5 }],
    ['circle', { "className": "ln", "cx": 44, "cy": 80, "r": 5 }],
    ['circle', { "className": "ln", "cx": 90, "cy": 76, "r": 5 }],
    ['circle', { "className": "gd", "cx": 80, "cy": 44, "r": 5 }],
  ],
  layers: [
    ['path', { "className": "ln", "d": "M60 20 104 42 60 64 16 42z" }],
    ['path', { "className": "ln", "d": "M16 60l44 22 44-22" }],
    ['path', { "className": "fl", "d": "M16 78l44 22 44-22-10-5-34 17-34-17z" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 42, "r": 5 }],
  ],
  window: [
    ['path', { "className": "ln", "d": "M14 20h92L70 62v30l-20 10V62z" }],
    ['circle', { "className": "fl", "cx": 88, "cy": 88, "r": 16 }],
    ['path', { "className": "ln-d", "d": "M88 80v8l6 4" }],
    ['circle', { "className": "gd", "cx": 30, "cy": 20, "r": 5 }],
  ],
  start: [
    ['rect', { "className": "ln", "x": 32, "y": 32, "width": 56, "height": 56, "rx": 10 }],
    ['rect', { "className": "fl", "x": 46, "y": 46, "width": 28, "height": 28, "rx": 5 }],
    ['path', { "className": "ln", "d": "M48 18v14M60 18v14M72 18v14M48 88v14M60 88v14M72 88v14M18 48h14M18 60h14M18 72h14M88 48h14M88 60h14M88 72h14" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 60, "r": 5 }],
  ],
  outputs: [
    ['rect', { "className": "fl", "x": 12, "y": 48, "width": 24, "height": 24, "rx": 6 }],
    ['path', { "className": "ln", "d": "M36 60h18M54 60c14 0 14-36 30-36M54 60h30M54 60c14 0 14 36 30 36" }],
    ['circle', { "className": "ln", "cx": 96, "cy": 24, "r": 8 }],
    ['circle', { "className": "ln", "cx": 96, "cy": 60, "r": 8 }],
    ['circle', { "className": "gd", "cx": 96, "cy": 96, "r": 8 }],
  ],
  alone: [
    ['circle', { "className": "ln", "cx": 24, "cy": 30, "r": 7 }],
    ['circle', { "className": "ln", "cx": 96, "cy": 30, "r": 7 }],
    ['circle', { "className": "ln", "cx": 24, "cy": 92, "r": 7 }],
    ['circle', { "className": "ln", "cx": 96, "cy": 92, "r": 7 }],
    ['circle', { "className": "fl", "cx": 60, "cy": 46, "r": 11 }],
    ['path', { "className": "ln", "d": "M40 90c0-14 9-24 20-24s20 10 20 24" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 46, "r": 4 }],
  ],
  leave: [
    ['path', { "className": "ln", "d": "M30 106V16h46v90" }],
    ['path', { "className": "fl", "d": "M30 16l30 10v86l-30-6z" }],
    ['path', { "className": "ln", "d": "M80 62h28M98 52l10 10-10 10" }],
    ['circle', { "className": "gd", "cx": 52, "cy": 64, "r": 4 }],
  ],
  bubble: [
    ['circle', { "className": "ln", "cx": 56, "cy": 62, "r": 38 }],
    ['path', { "className": "ln", "d": "M36 44a24 24 0 0 1 18-12" }],
    ['path', { "className": "fl", "d": "M86 22l14-8-4 16z" }],
    ['path', { "className": "ln", "d": "M90 26 76 40" }],
    ['circle', { "className": "gd", "cx": 100, "cy": 14, "r": 5 }],
  ],
  hire: [
    ['circle', { "className": "fl", "cx": 46, "cy": 40, "r": 16 }],
    ['path', { "className": "ln", "d": "M16 100c0-20 13-34 30-34s30 14 30 34" }],
    ['circle', { "className": "ln", "cx": 92, "cy": 72, "r": 18 }],
    ['path', { "className": "ln", "d": "M92 62v10l7 5" }],
    ['circle', { "className": "gd", "cx": 92, "cy": 50, "r": 4 }],
  ],
  bias: [
    ['path', { "className": "ln", "d": "M14 60s18-30 46-30 46 30 46 30-18 30-46 30-46-30-46-30z" }],
    ['circle', { "className": "fl", "cx": 60, "cy": 60, "r": 14 }],
    ['path', { "className": "ln", "d": "M22 104 98 16", "strokeDasharray": "4 7" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 60, "r": 5 }],
  ],
  target: [
    ['circle', { "className": "ln", "cx": 54, "cy": 66, "r": 40 }],
    ['circle', { "className": "ln", "cx": 54, "cy": 66, "r": 24 }],
    ['circle', { "className": "fl", "cx": 54, "cy": 66, "r": 9 }],
    ['path', { "className": "ln", "d": "M106 14 80 40M80 40v-12M80 40h12" }],
    ['circle', { "className": "gd", "cx": 80, "cy": 40, "r": 5 }],
  ],
  bubbleq: [
    ['circle', { "className": "ln", "cx": 60, "cy": 58, "r": 42 }],
    ['path', { "className": "ln", "d": "M48 48a12 12 0 1 1 18 10c-4 3-6 5-6 10" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 82, "r": 5 }],
    ['circle', { "className": "fl", "cx": 96, "cy": 100, "r": 10 }],
  ],
  deeper: [
    ['path', { "className": "ln", "d": "M14 28h92M24 52h72M36 76h48" }],
    ['circle', { "className": "ln", "cx": 60, "cy": 88, "r": 14 }],
    ['path', { "className": "ln", "d": "M70 98l14 14" }],
    ['path', { "className": "fl", "d": "M50 40h20l-10 10z" }],
    ['circle', { "className": "gd", "cx": 60, "cy": 88, "r": 4 }],
  ],
  decide: [
    ['path', { "className": "ln", "d": "M60 108V64M60 64 30 30M60 64l30-34" }],
    ['path', { "className": "ln", "d": "M20 30h20M80 30h20" }],
    ['circle', { "className": "fl", "cx": 90, "cy": 30, "r": 10 }],
    ['circle', { "className": "ln", "cx": 30, "cy": 30, "r": 10 }],
    ['circle', { "className": "gd", "cx": 60, "cy": 64, "r": 6 }],
  ],
}

interface Props {
  name:       IconKey
  className?: string
}

export function TopicIcon({ name, className = '' }: Props) {
  const uid = useId().replace(/:/g, '')
  const tf = `tf-${uid}`, gd = `gd-${uid}`
  return (
    <svg className={`ico ${className}`.trim()} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={tf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4FD3C0" /><stop offset=".55" stopColor="#14A08F" /><stop offset="1" stopColor="#0B6E62" />
        </linearGradient>
        <linearGradient id={gd} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F1DFAE" /><stop offset=".5" stopColor="#D8B977" /><stop offset="1" stopColor="#B88F48" />
        </linearGradient>
      </defs>
      {ICONS[name].map(([Tag, a], i) => {
        const cls = String(a.className ?? '')
        const extra: Record<string, string | number> = {}
        if (cls === 'fl') extra.fill = `url(#${tf})`
        if (cls === 'gd') extra.fill = `url(#${gd})`
        if (cls === 'ln' || cls === 'ln-d' || cls === 'fl-s') extra.pathLength = 1
        const El = Tag as unknown as React.ElementType
        return <El key={i} {...a} {...extra} />
      })}
    </svg>
  )
}
