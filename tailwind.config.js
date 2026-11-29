/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // ─── Gear Up tokens — mirror :root in app/globals.css ───────────────────
      colors: {
        black:         '#070909',   // dark surfaces (header, hero, footer)
        panel:         '#111515',   // raised panel on black
        'line-dark':   '#222828',   // hairline on black
        frost:         '#E7EEEC',   // text on black
        'muted-dark':  '#86938F',   // secondary text on black
        white:         '#FFFFFF',
        mist:          '#F3F7F6',   // pale section background
        'line-light':  '#E0E7E5',   // hairline on white
        ink:           '#070909',   // main text on white
        'muted-light': '#56635F',   // secondary text on white
        teal:          '#0E7C6F',   // links, accents (text-safe on white)
        'teal-light':  '#45D1BE',
        'teal-bright': '#2DBBA6',   // accents on black only
        gold:          '#C9A86A',   // accents on black only
        'gold-deep':   '#8A6A2F',   // gold that is text-safe on white
      },
      fontFamily: {
        // Self-hosted by next/font in app/layout.tsx, exposed as CSS variables.
        readex:  ['var(--font-readex)',  'system-ui', 'sans-serif'], // all Arabic text
        brand:   ['var(--font-brand)',   'Georgia', 'serif'],        // Latin brand name
        manrope: ['var(--font-manrope)', 'system-ui', 'sans-serif'], // Latin UI bits
      },
      transitionTimingFunction: {
        gear: 'cubic-bezier(.2,.7,.2,1)',
      },
      maxWidth: {
        shell:   '1200px',
        reading: '720px',
      },
    },
  },
  plugins: [],
}
