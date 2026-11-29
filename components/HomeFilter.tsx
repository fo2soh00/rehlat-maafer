'use client'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// useLayoutEffect warns during the static render; it only matters in the browser.
const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export interface FilterOption {
  key:   string   // 'all' or a tag slug
  label: string
  count: string   // already in Arabic-Indic digits
}

interface Props {
  options: FilterOption[]
  /** CSS selector of the region whose items/sections are filtered. */
  scope:   string
}

/**
 * Client-side pillar filter for the home page.
 *
 * Every filterable item carries `data-t="<tag slug>"`; every section that holds
 * such items carries `data-fsec`. Picking a pillar hides the other pillars'
 * items across the whole page and hides any section left empty. The choice is
 * mirrored in `?t=<slug>` so a filtered home can be shared; with JS off the
 * page simply shows everything (the /tag/<slug>/ pages still exist).
 * A black pill slides to the active chip; items that come back fade in.
 */
export default function HomeFilter({ options, scope }: Props) {
  const [active, setActive] = useState('all')
  const anchor = useRef<HTMLDivElement>(null)
  const row    = useRef<HTMLDivElement>(null)
  const ind    = useRef<HTMLSpanElement>(null)

  const moveInd = useCallback(() => {
    const r = row.current, i = ind.current
    const b = r?.querySelector<HTMLElement>('.hf-b[aria-pressed="true"]')
    if (!r || !i || !b) return
    i.style.width = `${b.offsetWidth}px`
    i.style.left  = `${b.offsetLeft}px`
    r.classList.add('has-ind')
  }, [])

  useIsoLayout(() => { moveInd() }, [active, moveInd])

  useEffect(() => {
    // Fonts swap in after first paint and change chip widths.
    document.fonts?.ready.then(() => { moveInd(); ind.current?.classList.add('ready') })
    window.addEventListener('resize', moveInd)
    return () => window.removeEventListener('resize', moveInd)
  }, [moveInd])

  const apply = (key: string) => {
    const root = document.querySelector(scope)
    if (!root) return
    root.querySelectorAll<HTMLElement>('[data-t]').forEach(el => {
      const gone = key !== 'all' && el.dataset.t !== key
      el.classList.toggle('is-gone', gone)
      if (!gone) {
        // Restart the fade/scale-in, and count it as revealed.
        el.classList.remove('enter')
        void el.offsetWidth
        el.classList.add('enter', 'in')
      }
    })
    root.querySelectorAll<HTMLElement>('[data-fsec]').forEach(sec => {
      const items = Array.from(sec.querySelectorAll<HTMLElement>('[data-t]'))
      sec.classList.toggle('is-gone', items.length > 0 && items.every(i => i.classList.contains('is-gone')))
    })
  }

  // The bar sticks right under the topbar, whose height changes with width.
  useEffect(() => {
    const set = () => {
      const h = document.querySelector<HTMLElement>('.topbar')?.offsetHeight
      if (h) document.documentElement.style.setProperty('--topbar-h', `${h}px`)
    }
    set()
    window.addEventListener('resize', set)
    return () => window.removeEventListener('resize', set)
  }, [])

  // Initial state from the URL (?t=ai|building|leadership).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('t')
    if (t && options.some(o => o.key === t)) { setActive(t); apply(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const choose = (key: string) => {
    setActive(key)
    apply(key)

    const url = new URL(window.location.href)
    if (key === 'all') url.searchParams.delete('t')
    else url.searchParams.set('t', key)
    window.history.replaceState(null, '', url.pathname + url.search + url.hash)

    // Bring the bar back to the top of the viewport, under the topbar.
    const top = anchor.current
    if (top) {
      const bar = document.querySelector<HTMLElement>('.topbar')?.offsetHeight ?? 0
      const y   = top.getBoundingClientRect().top + window.scrollY - bar
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (window.scrollY > y) window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <>
      <div ref={anchor} aria-hidden="true" />
      <div className="hf" role="group" aria-label="تصفية حسب المحور">
        <div className="hf-in" ref={row}>
          <span className="hf-ind" ref={ind} aria-hidden="true" />
          {options.map(o => (
            <button
              key={o.key}
              type="button"
              className="hf-b"
              aria-pressed={active === o.key}
              onClick={() => choose(o.key)}
            >
              {o.key !== 'all' && <span className="gd" style={{ background: `var(--dot-${o.key})` }} aria-hidden="true" />}
              {o.label} <em>{o.count}</em>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
