'use client'

import type { AsciiLogoName } from '@/content/types'
import {
  createLogo,
  LOGO_COLORS,
  LOGO_ROWS,
  LOGO_STILL,
} from '@/lib/ascii/logos'
import { AsciiCanvas } from './ascii-canvas'

const GLOWS = ['blur-[3px] opacity-50', 'blur-[11px] opacity-35'] as const

interface LogoArtProps {
  logo: AsciiLogoName
  label: string
}

/**
 * One of the 3D skill logos, picked by name (see
 * `@/lib/ascii/logos`). Hovering leans it towards the cursor; a click sends
 * a ripple of light across it.
 */
export function LogoArt({ logo, label }: LogoArtProps) {
  return (
    <AsciiCanvas
      // A field belongs to one logo, so another logo is another canvas.
      key={logo}
      label={label}
      createField={(cols, rows, aspect) => createLogo(logo, cols, rows, aspect)}
      colors={LOGO_COLORS[logo]}
      fps={30}
      rows={LOGO_ROWS}
      trail={0.3}
      stillAt={LOGO_STILL}
      glows={GLOWS}
    />
  )
}
