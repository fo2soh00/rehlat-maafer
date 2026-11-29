import Link from 'next/link'
import { TopicIcon, iconFor } from '@/lib/icons'

/**
 * A designed cover drawn in code — no image file. Black panel with a soft
 * teal glow, a topic icon in the top-left corner (lib/icons.tsx), the pillar
 * pill and, for series episodes, a gold «EP 0N» chip. The title sits at the
 * bottom. A real photo (`photo`) fills the box instead of the icon.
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
  /** A real photo (see listPhoto). When set it fills the box instead of the icon. */
  photo?:   string
  /** Front matter `icon:` — optional override of the slug / pillar mapping. */
  icon?:    string
}

export default function Cover({ slug, title, tag, episode, size, href, as = 'h3', photo, icon }: Props) {
  const Title = as

  return (
    <div className={`cv cv-${size}${photo ? ' cv-photo' : ''}`}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimiser
        <img className="cv-img" src={photo} alt={title} loading="lazy" decoding="async" />
      ) : (
        <TopicIcon name={iconFor(slug, tag, icon)} />
      )}
      <span className="cv-top">
        {typeof episode === 'number' && <span className="cv-ep">EP {String(episode).padStart(2, '0')}</span>}
        <span className="cv-pill">{tag}</span>
      </span>
      <Title className="cv-title">{href ? <Link href={href}>{title}</Link> : title}</Title>
    </div>
  )
}
