import type { Metadata } from 'next'
import { Readex_Pro, DM_Serif_Display, Manrope } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import { BLOG_CONFIG } from '@/lib/config'

const SITE_TITLE = `${BLOG_CONFIG.blogName} — ${BLOG_CONFIG.siteTitle}`

// Self-hosted at build time by next/font — no runtime request to Google.
// Readex Pro carries all Arabic text (titles 700, body 400, lede 500).
const readex = Readex_Pro({
  subsets:  ['arabic', 'latin'],
  weight:   'variable',
  variable: '--font-readex',
  display:  'swap',
})

// Latin brand name only (topbar, home hero).
const dmSerif = DM_Serif_Display({
  subsets:  ['latin'],
  weight:   '400',
  style:    ['normal', 'italic'],
  variable: '--font-brand',
  display:  'swap',
})

// Latin UI bits: EP chip, numbers.
const manrope = Manrope({
  subsets:  ['latin'],
  weight:   'variable',
  variable: '--font-manrope',
  display:  'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(BLOG_CONFIG.siteUrl),
  title: {
    default:  SITE_TITLE,
    template: `%s — ${BLOG_CONFIG.siteTitle}`,
  },
  description: BLOG_CONFIG.tagline,
  alternates: { canonical: '/' },
  openGraph: {
    type:        'website',
    locale:      'ar_SA',
    url:         '/',
    siteName:    BLOG_CONFIG.blogName,
    title:       SITE_TITLE,
    description: BLOG_CONFIG.tagline,
    images:      [{ url: '/og/default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       SITE_TITLE,
    description: BLOG_CONFIG.tagline,
    images:      ['/og/default.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${readex.variable} ${dmSerif.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" title={SITE_TITLE} href="/feed.xml" />
        {/* Hidden-until-revealed states apply only once JS runs, so the static
            export never ships invisible text. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${BLOG_CONFIG.gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${BLOG_CONFIG.gtmId}');`}
        </Script>
        <a href="#content" className="skip">تخطَّ إلى المحتوى</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  )
}
