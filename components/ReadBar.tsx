'use client'
import { useEffect, useRef } from 'react'

/** 3px reading-progress bar fixed at the top of an article page. */
export default function ReadBar() {
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const upd = () => {
      const h = document.documentElement
      const p = h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    return () => { window.removeEventListener('scroll', upd); window.removeEventListener('resize', upd) }
  }, [])
  return <div className="readbar" aria-hidden="true"><i ref={bar} /></div>
}
