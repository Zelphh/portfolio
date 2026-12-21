'use client'

import {
  CASE_COLORS,
  PIPELINE_COPY,
  PIPELINE_ROWS,
  PIPELINE_STILL,
  PipelineField,
  RELEASE_ROWS,
  RELEASE_STILL,
  ReleaseField,
  STREAM_ROWS,
  STREAM_STILL,
  StreamField,
} from '@/lib/ascii/cases'
import type { CaseArtName } from '@/content/cases'
import type { Locale } from '@/i18n/config'
import { AsciiCanvas } from './ascii-canvas'

const GLOWS = ['blur-[6px] opacity-30'] as const

const SCENES = {
  stream: {
    create: (cols: number, rows: number) => new StreamField(cols, rows),
    rows: STREAM_ROWS,
    still: STREAM_STILL,
    trail: 0.2,
  },
  release: {
    create: (cols: number, rows: number) => new ReleaseField(cols, rows),
    rows: RELEASE_ROWS,
    still: RELEASE_STILL,
    // Labels ride along with the commits; a trail would smear them.
    trail: 0,
  },
  pipeline: {
    create: (cols: number, rows: number, locale: Locale) =>
      new PipelineField(cols, rows, PIPELINE_COPY[locale]),
    rows: PIPELINE_ROWS,
    still: PIPELINE_STILL,
    // A short trail behind the falling data; the labels sit still.
    trail: 0.15,
  },
} as const

interface CaseArtProps {
  art: CaseArtName
  label: string
  /** Language of the words some scenes print. */
  locale: Locale
  className?: string
}

/** The animation at the top of a case card (see `@/lib/ascii/cases`). */
export function CaseArt({ art, label, locale, className }: CaseArtProps) {
  const scene = SCENES[art]
  return (
    <AsciiCanvas
      label={label}
      className={className}
      createField={(cols, rows) => scene.create(cols, rows, locale)}
      colors={CASE_COLORS}
      fps={30}
      rows={scene.rows}
      trail={scene.trail}
      stillAt={scene.still}
      glows={GLOWS}
    />
  )
}
