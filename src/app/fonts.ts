import localFont from 'next/font/local'

/**
 * Shared by every root layout — the locale layout and the global 404 — so
 * both pages load the same font files instead of declaring them twice.
 *
 * The files live in the repo rather than coming from `next/font/google`: when
 * that download fails, `next dev` silently serves the fallback font instead.
 */
export const display = localFont({
  src: '../assets/fonts/archivo.woff2',
  weight: '100 900',
  variable: '--font-archivo',
  display: 'swap',
})

/**
 * Subset of the official JetBrains Mono that keeps the box-drawing, block and
 * arrow glyphs the ASCII art needs; Google's subsets leave them out.
 *
 * No adjusted fallback: Next would build it from Arial, whose proportional
 * widths break every character grid. Without it the stack in `globals.css`
 * falls through to the system's monospace fonts.
 */
export const mono = localFont({
  src: '../assets/fonts/jetbrains-mono.woff2',
  weight: '100 800',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  adjustFontFallback: false,
})
