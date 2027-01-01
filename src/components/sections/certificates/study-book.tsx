'use client'

import Image from 'next/image'
import { type CSSProperties, useMemo, useState } from 'react'
import type { Certificate, StudyKind } from '@/content/types'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'
import { cn } from '@/lib/utils'
import { CertificateLightbox } from './certificate-lightbox'

/** Glyphs the figure's static is drawn from. */
const NOISE = ".,:;'~-_+*"
/** Enough characters to fill the figure at any width it is given. */
const NOISE_LENGTH = 1400
/** Figure proportions for a scan with no aspect on file. */
const FALLBACK_ASPECT = '3 / 2'

/** The book's colour per kind, matching its spine on the shelf. */
const KIND_COLOR: Readonly<Record<StudyKind, string>> = {
  degree: 'var(--color-accent)',
  course: 'var(--color-moss-light)',
  certification: 'var(--color-sand)',
}

/**
 * Deterministic static for the figure, seeded by the entry so each one gets
 * its own pattern and the same entry always gets the same one.
 */
function noiseFor(seed: string): string {
  const offset = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return Array.from(
    { length: NOISE_LENGTH },
    (_, k) => NOISE[(k * 7 + k * k * 3 + offset) % NOISE.length],
  ).join('')
}

/** `label ......... value`, the leaders filling whatever width is left. */
function Leader({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="shrink-0 text-fg-fainter">{label}</dt>
      <span aria-hidden className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-line-bright">
        {'.'.repeat(120)}
      </span>
      <dd className="max-w-[70%] shrink-0 text-right text-fg-dim">{value}</dd>
    </div>
  )
}

interface StudyBookProps {
  certificate: Certificate
  /** Position on the shelf, for the page numbers and the figure number. */
  index: number
  locale: Locale
  copy: Dictionary['certificates']
  /** Id of the tab that opened it, for `aria-labelledby`. */
  tabId: string
  id: string
}

/**
 * The study picked on the shelf, lying open: the left page holds the
 * figure (the scan, or the institution's mark over static) with a caption
 * and a colophon of the facts; the right page the write-up, its topics and
 * the link to the credential.
 *
 * It is the study's book made literal — running heads, page numbers, a
 * shadow into the gutter, a ribbon in the spine's colour and the page
 * block peeking out underneath. Picking another book remounts the pages
 * (they are keyed by id), which plays the page turn in `globals.css`.
 */
export function StudyBook({ certificate, index, locale, copy, tabId, id }: StudyBookProps) {
  // The figure's rectangle, which the lightbox grows from; set means it is up.
  const [zoomOrigin, setZoomOrigin] = useState<DOMRect | null>(null)
  const noise = useMemo(() => noiseFor(certificate.id), [certificate.id])
  const { image } = certificate
  const kind = copy.kinds[certificate.kind].toLowerCase()
  const page = index * 2 + 1

  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={tabId}
      style={{ '--book': KIND_COLOR[certificate.kind] } as CSSProperties}
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-xs">
        <p className="text-fg-faint">
          <span className="text-moss-light">$</span> less ~/studies/{certificate.id}.md
        </p>
        <p aria-hidden className="text-fg-ghost">
          {copy.book.hint}
        </p>
      </div>

      <div className="relative pb-3">
        {/* The page block, two edges peeking out under the cover. */}
        <div aria-hidden className="absolute inset-x-2 bottom-1.5 top-2 rounded-lg border border-line-soft bg-surface" />
        <div aria-hidden className="absolute inset-x-4 bottom-0 top-4 rounded-lg border border-line-soft bg-ink" />

        <article
          key={certificate.id}
          className="study-book relative grid overflow-hidden rounded-lg border border-line bg-surface lg:grid-cols-2"
        >
          {/* The ribbon, hanging off the top near the spine. */}
          <span
            aria-hidden
            className="absolute top-0 z-10 h-12 w-3 bg-[var(--book)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] max-lg:right-8 lg:left-[calc(50%+1.25rem)]"
          />

          {/* Left page: figure, caption, colophon. */}
          <div className="study-page study-page-left flex flex-col gap-6 px-5 pb-6 pt-5 sm:px-9 sm:pt-7 lg:bg-[linear-gradient(to_left,rgb(0_0_0/0.28),transparent_3.5rem)]">
            <p className="text-[0.625rem] uppercase tracking-[0.24em] text-fg-ghost">
              {certificate.issuer}
            </p>

            <figure className="grid gap-3">
              <div
                className={cn(
                  'relative grid w-full place-items-center overflow-hidden rounded-md border border-line-soft bg-surface-raised',
                  !image && 'aspect-[3/2]',
                )}
                style={
                  image
                    ? {
                        aspectRatio:
                          certificate.previewAspect ?? certificate.imageAspect ?? FALLBACK_ASPECT,
                      }
                    : undefined
                }
              >
                {image ? (
                  <button
                    type="button"
                    onClick={(event) => setZoomOrigin(event.currentTarget.getBoundingClientRect())}
                    aria-label={copy.enlarge}
                    className="group absolute inset-0 cursor-zoom-in"
                  >
                    <Image
                      src={image}
                      alt={certificate.name[locale]}
                      fill
                      sizes="(width >= 64rem) 560px, 100vw"
                      className={cn(
                        'object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]',
                        certificate.previewAspect && 'object-top',
                      )}
                    />
                  </button>
                ) : (
                  <>
                    <pre
                      aria-hidden
                      className="pointer-events-none absolute inset-0 m-0 select-none overflow-hidden whitespace-pre-wrap break-all px-3 py-2.5 text-xs leading-[1.5] text-[#262822]"
                    >
                      {noise}
                    </pre>
                    {certificate.logo ? (
                      <Image
                        src={certificate.logo}
                        alt={certificate.issuer}
                        width={614}
                        height={499}
                        className="relative h-[62%] w-auto rounded-xl shadow-float"
                      />
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element --
                         Local SVG: the optimizer has nothing to do with a 1 kB
                         vector, and would only add a request through /_next/image. */
                      <img src={certificate.icon} alt="" aria-hidden className="relative block h-20 w-20" />
                    )}
                  </>
                )}
              </div>
              <figcaption className="text-xs italic text-fg-ghost">
                fig. {index + 1} — {certificate.issuer}, {certificate.year}
              </figcaption>
            </figure>

            <dl className="grid grid-cols-[minmax(0,1fr)] gap-1.5 text-xs">
              <Leader label={copy.book.kind} value={kind} />
              <Leader label={copy.book.year} value={certificate.year} />
              {certificate.hours && <Leader label={copy.book.hours} value={certificate.hours} />}
              <Leader label={copy.book.issuer} value={certificate.issuer} />
            </dl>

            <p aria-hidden className="mt-auto pt-2 text-center text-[0.6875rem] text-fg-ghost">
              — {page} —
            </p>
          </div>

          {/* Right page: the write-up. The spine is its left edge. */}
          <div className="study-page study-page-right flex flex-col gap-5 border-line-bright px-5 pb-6 pt-5 max-lg:border-t max-lg:border-dashed sm:px-9 sm:pt-7 lg:border-l lg:border-dashed lg:bg-[linear-gradient(to_right,rgb(0_0_0/0.28),transparent_3.5rem)]">
            <p className="text-right text-[0.625rem] uppercase tracking-[0.24em] text-[var(--book)]">
              [{kind}]
            </p>

            {/* Centred in whatever height the left page gives the spread. */}
            <div className="my-auto flex flex-col gap-5">
              <h3 className="text-balance font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-fg">
                {certificate.name[locale]}
              </h3>

              <div className="grid gap-4 text-pretty text-[0.9375rem] leading-[1.9] text-fg-dim">
                {certificate.story[locale].map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-fg-subtle">
                {certificate.topics[locale].map((topic) => (
                  <li key={topic}>
                    <span className="text-[var(--book)]">#</span>
                    {topic.toLowerCase()}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-line pt-4">
                <span className="text-xs text-fg-ghost">
                  {certificate.url ? copy.certNote : copy.noCert}
                </span>
                {certificate.url && (
                  <a
                    href={certificate.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[0.8125rem] text-accent transition-colors hover:text-fg"
                  >
                    {copy.openCertificate}
                  </a>
                )}
              </div>
            </div>

            <p aria-hidden className="pt-2 text-center text-[0.6875rem] text-fg-ghost">
              — {page + 1} —
            </p>
          </div>
        </article>
      </div>

      {zoomOrigin && image && (
        <CertificateLightbox
          certificate={{ ...certificate, image }}
          locale={locale}
          closeLabel={copy.close}
          origin={zoomOrigin}
          onClose={() => setZoomOrigin(null)}
        />
      )}
    </div>
  )
}
