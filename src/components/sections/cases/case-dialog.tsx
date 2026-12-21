'use client'

import { CaseArt } from '@/components/ascii'
import { Modal } from '@/components/ui/modal'
import type { CaseMeasure, CaseStudy } from '@/content/cases'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'
import { cn } from '@/lib/utils'

interface CaseDialogProps {
  study: CaseStudy
  locale: Locale
  copy: Dictionary['cases']
  onClose: () => void
}

/** Characters of the longest bar. Every bar in a measure scales to it. */
const BAR_WIDTH = 24

/** Partial blocks, one eighth of a cell each, from ▏ up to a full █. */
const EIGHTHS = ['', '▏', '▎', '▍', '▌', '▋', '▊', '▉']

/** A text bar of `value / max`; anything above zero draws at least ▏. */
function asciiBar(value: number, max: number): string {
  const eighths = Math.max(1, Math.round((value / max) * BAR_WIDTH * 8))
  return '█'.repeat(Math.floor(eighths / 8)) + EIGHTHS[eighths % 8]
}

/** `654 / 9` → `73×`; one decimal below ten, so `3.1×` keeps its point. */
function ratio(measure: CaseMeasure, locale: Locale): string {
  const times = measure.before.value / measure.after.value
  return `${times.toLocaleString(locale === 'pt' ? 'pt-BR' : 'en-US', {
    maximumFractionDigits: times < 10 ? 1 : 0,
  })}×`
}

function MeasureBars({
  measure,
  sides,
  locale,
  lessLabel,
}: {
  measure: CaseMeasure
  sides: NonNullable<CaseStudy['sides']>
  locale: Locale
  lessLabel: string
}) {
  const max = Math.max(measure.before.value, measure.after.value)
  const rows = [
    { side: sides.before, point: measure.before, after: false },
    { side: sides.after, point: measure.after, after: true },
  ]

  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-4 text-[0.75rem] tracking-[0.08em]">
        <span className="text-fg-dim">{measure.label[locale]}</span>
        <span className="text-moss-light">
          {ratio(measure, locale)} {lessLabel}
        </span>
      </div>
      <dl className="grid grid-cols-[3.75rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 text-[0.8125rem] leading-[1.5]">
        {rows.map(({ side, point, after }) => (
          <div key={side} className="contents">
            <dt className={after ? 'text-accent' : 'text-warn'}>{side}</dt>
            <dd
              aria-hidden
              className={cn(
                'overflow-hidden whitespace-pre',
                after ? 'text-accent' : 'text-warn/70',
              )}
            >
              {asciiBar(point.value, max)}
            </dd>
            <dd
              className={cn(
                'text-right tabular-nums',
                after ? 'text-fg-strong' : 'text-fg-subtle',
              )}
            >
              {point.display}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/**
 * The whole case: the animation again as a header, problem → solution →
 * result, then the benchmark bars or the example run. Rendered only while
 * open; `Modal` handles focus, escape, scroll lock and the motion.
 */
export function CaseDialog({ study, locale, copy, onClose }: CaseDialogProps) {
  const steps = [
    { key: 'problem', label: copy.problem, text: study.problem[locale] },
    { key: 'solution', label: copy.solution, text: study.solution[locale] },
    { key: 'result', label: copy.result, text: study.result[locale] },
  ]
  const consoleLines = study.console?.[locale]

  return (
    <Modal
      onClose={onClose}
      closeLabel={copy.close}
      path={`~/cases/${study.id}.md`}
      width="47.5rem"
      labelledBy="case-dialog-title"
    >
      <div className="h-[clamp(11rem,32vh,16rem)] overflow-hidden border-b border-line-soft bg-panel px-3 py-3">
        <CaseArt art={study.art} label={study.artLabel[locale]} locale={locale} />
      </div>

      <div className="grid gap-7 px-5 pb-7 pt-7 sm:px-9 sm:pb-8 sm:pt-9">
        <div className="grid gap-2">
          <span className="text-[0.6875rem] uppercase tracking-[0.22em] text-fg-fainter">
            {study.company}
          </span>
          <h3
            id="case-dialog-title"
            className="text-balance font-display text-[clamp(1.75rem,5vw,2.25rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-fg"
          >
            {study.title[locale]}
          </h3>
        </div>

        <ol className="grid gap-5">
          {steps.map((step, i) => (
            <li key={step.key} className="grid gap-1">
              <span className="text-[0.75rem] tracking-[0.12em] text-moss-light">
                <span aria-hidden className="text-fg-ghost">
                  {String(i + 1).padStart(2, '0')}{' '}
                </span>
                {step.label}
              </span>
              <p className="text-pretty text-base leading-[1.85] text-fg-dim">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        {study.measures && study.sides && (
          <figure className="grid gap-5 rounded-lg border border-line-soft bg-panel p-5">
            <figcaption className="text-[0.6875rem] uppercase tracking-[0.22em] text-fg-fainter">
              {copy.benchmark}
            </figcaption>
            {study.measures.map((measure) => (
              <MeasureBars
                key={measure.id}
                measure={measure}
                sides={study.sides!}
                locale={locale}
                lessLabel={copy.less}
              />
            ))}
            {study.method && (
              <p className="border-t border-dashed border-line pt-4 text-[0.75rem] leading-[1.6] text-fg-ghost">
                * {study.method[locale]}
              </p>
            )}
          </figure>
        )}

        {consoleLines && (
          <figure className="grid gap-3 rounded-lg border border-line-soft bg-panel p-5">
            <figcaption className="text-[0.6875rem] uppercase tracking-[0.22em] text-fg-fainter">
              {copy.example}
            </figcaption>
            <pre className="overflow-x-auto text-[0.8125rem] leading-[1.7]">
              {consoleLines.map((line) => (
                <span
                  key={line}
                  className={cn(
                    'block',
                    line.startsWith('$')
                      ? 'text-fg-strong'
                      : line.startsWith('→')
                        ? 'text-accent'
                        : 'text-fg-dim',
                  )}
                >
                  {line}
                </span>
              ))}
            </pre>
          </figure>
        )}

        {study.links && study.links.length > 0 && (
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.875rem]">
            {study.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent transition-colors hover:text-fg"
                >
                  {link.label[locale]} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap gap-2 border-t border-dashed border-line pt-5">
          {study.stack.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-line-strong px-2.5 py-[0.3125rem] text-[0.6875rem] tracking-[0.12em] text-fg-subtle"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  )
}
