/**
 * ── Blog Configuration ──────────────────────────────────────────────────
 * Edit this file to change the tagline, author details, and links.
 * This is the ONLY file you need to touch for personal details.
 */

export const BLOG_CONFIG = {
  // blogName is only read by scripts/og.mjs (share-card brand line); the UI shows siteTitle.
  blogName:  'مصطفى فؤاد',
  siteTitle: 'مصطفى فؤاد',

  // ↓ Canonical origin — used by metadataBase, sitemap, RSS and JSON-LD.
  siteUrl:   'https://moustafafouad.com',

  // ↓ Google Tag Manager container — loaded on every page by app/layout.tsx.
  //   GA4 is configured inside GTM, not in code.
  gtmId:     'GTM-PJD46LCB',
  // ← Moustafa may replace this line
  tagline:   'ابنِ ما يدوم.',

  // ↓ Author identity. authorRole shows in the author strip and the footer;
  //   authorBio is About-page only since Part C dropped the home sidebar.
  // ← Moustafa may replace this line
  authorRole: 'رائد أعمال',
  // ← Moustafa may replace this line
  authorBio:  'بديت صيدلي، بس اخترت أبني. هنا بكتب عن رحلة البناء بحلوها ومرّها، الأيام الصعبة، الانتصارات الصغيرة، واللي بتتعلمه في الطريق.',

  // Home + tag pages: every Nth item in the list is a full card (thumbnail if
  // it has a cover), the rest are compact rows.
  cardEvery: 4,

  // ↓ Home layout C.
  //   homeQuoteSlug: the article whose excerpt fills the dark quote band
  //   (file name without .md). Empty = the newest non-series article not
  //   already shown above it.
  homeQuoteSlug:   '',
  //   homeScrollerTag: the pillar of the second sideways row (tag name).
  homeScrollerTag: 'قيادة',

  // ↓ Your contact links
  linkedin:  'https://www.linkedin.com/in/moustafa-fouad-81646b2b6/',
  whatsapp:  'https://wa.me/message/7CRHXZWXN44PI1',
  email:     'moustafa@gearupksa.com',
} as const

/** «مصطفى فؤاد · ابنِ ما يدوم»: home <title>, feed title, RSS link title. */
export const SITE_TITLE = `${BLOG_CONFIG.siteTitle} · ${BLOG_CONFIG.tagline.replace(/\.$/, '')}`
