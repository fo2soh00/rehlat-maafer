import { mosaic, TILE_COLORS } from '@/lib/tiles'

/**
 * Building-block tile art as inline SVG, rendered at build time (server
 * component, no runtime JS). Same seed → same pattern.
 * `slot` reserves one tile (deep ground) and draws `children` in it, e.g. the
 * topic icon on a cover. Columns count left to right in SVG space, so the
 * right-hand tile in RTL is `col: cols - 1`.
 */
interface Props {
  seed:       string
  cols:       number
  rows:       number
  goldEvery?: number
  className?: string
  slot?:      { col: number; row: number }
  children?:  React.ReactNode
}

export default function TileArt({ seed, cols, rows, goldEvery = 8, className, slot, children }: Props) {
  const s = 100
  const m = mosaic(seed, cols, rows, goldEvery, s, slot)
  return (
    <svg
      className={className}
      viewBox={`0 0 ${cols * s} ${rows * s}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g dangerouslySetInnerHTML={{ __html: m.svg }} />
      {slot && (
        <g>
          <rect x={slot.col * s} y={slot.row * s} width={s} height={s} fill={TILE_COLORS.d} />
          <svg x={slot.col * s + s * 0.18} y={slot.row * s + s * 0.18} width={s * 0.64} height={s * 0.64} overflow="visible">
            {children}
          </svg>
        </g>
      )}
    </svg>
  )
}
