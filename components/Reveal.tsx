'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Scroll reveal: every `.rv` fades up once when it enters the viewport
 * (adds `.in`). Siblings are staggered by 80ms. One observer per page view.
 * The hidden state lives under `html.js`, so without JS everything shows.
 */
export default function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.rv:not(.in)'))
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(el => el.classList.add('in'))
      return
    }
    items.forEach(el => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter(c => c.classList.contains('rv')) : [el]
      const i = sibs.indexOf(el)
      if (i > 0) el.style.setProperty('--rv-delay', `${(i % 4) * 80}ms`)
    })
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    items.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}
