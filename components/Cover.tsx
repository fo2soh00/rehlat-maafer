import Link from 'next/link'
import { TopicIcon, iconFor } from '@/lib/icons'
import TileArt from '@/components/TileArt'

/**
 * A designed cover drawn in code, no image file (mockups/personal-brand-mockup-v1.html §00):
 * a strip of building-block tiles on top (seeded by the slug, so every article
 * keeps its own pattern) and a black body below with the pillar pill, the gold
 * «EP 0N» chip for series episodes, and the title. The first tile (right-hand
 * in RTL) carries the topic icon (lib/icons.tsx) in teal-bright on deep.
 * A real photo (`photo`) fills the box instead; series episodes never get one
 * (lib/articles.ts listPhoto), so their old covers stay out of the cards.
 */

export type CoverSize = 'xl' | 'm' | 's'

interface Props {
  slug:     string
  title:    string
  tag:      string
  episode?: number
  size:     CoverSize
  /** When given, the title is the item's link (whole-item click via ::after). */
  href?:    string
  /** Heading level for the title; article page passes 'p' (h1 lives below). */
  as?:      'h2' | 'h3' | 'p'
  /** A real photo (see listPhoto). When set it fills the box instead of the tiles. */
  photo?:   string
  /** Front matter `icon:` — optional override of the slug / pillar mapping. */
  icon?:    string
}

const GRID: Record<CoverSize, [number, number]> = { s: [4, 1], m: [4, 1], xl: [6, 2] }

export default function Cover({ slug, title, tag, episode, size, href, as = 'h3', photo, icon }: Props) {
  const Title = as
  const top = (
    <span className="cv-top">
      {typeof episode === 'number' && <span className="cv-ep">EP {String(episode).padStart(2, '0')}</span>}
      <span className="cv-pill">{tag}</span>
    </span>
  )
  const heading = <Title className="cv-title">{href ? <Link href={href}>{title}</Link> : title}</Title>

  if (photo) {
    return (
      <div className={`cv cv-${size} cv-photo`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimiser */}
        <img className="cv-img" src={photo} alt={title} loading="lazy" decoding="async" />
        {top}
        {heading}
      </div>
    )
  }

  const [cols, rows] = GRID[size]
  return (
    <div className={`cv cv-${size} cv-tiles`}>
      <div className="cv-art" style={{ aspectRatio: `${cols} / ${rows}` }}>
        <TileArt seed={slug} cols={cols} rows={rows} slot={{ col: cols - 1, row: 0 }}>
          <TopicIcon name={iconFor(slug, tag, icon)} />
        </TileArt>
      </div>
      <div className="cv-body">
        {top}
        {heading}
      </div>
    </div>
  )
}
