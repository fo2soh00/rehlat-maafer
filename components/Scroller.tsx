'use client'
import { useEffect, useRef } from 'react'

interface Props {
  label:     string            // small kicker, e.g. «سلسلة · ٥ حلقات»
  title:     React.ReactNode   // section heading
  titleLtr?: boolean
  /** Show the progress line under the row (the series row). */
  progress?: boolean
  children:  React.ReactNode   // the cards
}

/**
 * A sideways row of cards. The track scrolls inside itself (scroll-snap,
 * hidden scrollbar, swipe on phones); arrow buttons page it on desktop.
 * In RTL a negative `left` moves forward, so «التالي» scrolls by -width.
 * The progress line reads |scrollLeft|, which is the same in every engine.
 */
export default function Scroller({ label, title, titleLtr, progress, children }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const bar   = useRef<HTMLElement>(null)

  const page = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const el = track.current, b = bar.current
    if (!el || !b) return
    const upd = () => {
      const max = el.scrollWidth - el.clientWidth
      const w = Math.min(100, Math.max(18, (el.clientWidth / el.scrollWidth) * 100))
      const p = max > 0 ? Math.min(1, Math.abs(el.scrollLeft) / max) : 0
      b.style.width = `${w}%`
      b.style.marginInlineStart = `${p * (100 - w)}%`
    }
    upd()
    el.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    return () => { el.removeEventListener('scroll', upd); window.removeEventListener('resize', upd) }
  }, [])

  return (
    <div className="w">
      <div className="sc-head rv">
        <div>
          <span className="lab">{label}</span>
          <h2 className="sc-title">{titleLtr ? <bdi dir="ltr">{title}</bdi> : title}</h2>
        </div>
        <div className="sc-arrows">
          <button type="button" onClick={() => page(1)} aria-label="السابق">→</button>
          <button type="button" onClick={() => page(-1)} aria-label="التالي">←</button>
        </div>
      </div>
      <div className="sc-track" ref={track}>{children}</div>
      {progress && <div className="sc-prog" aria-hidden="true"><i ref={bar} /></div>}
    </div>
  )
}
