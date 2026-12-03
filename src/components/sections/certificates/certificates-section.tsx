'use client'

import { type KeyboardEvent, useMemo, useRef, useState } from 'react'
import { BookshelfArt } from '@/components/ascii'
import { SectionHeading } from '@/components/ui/section-heading'
import { useConsoleSignal } from '@/components/widgets/console-bus'
import { CERTIFICATES } from '@/content/certificates'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'
import { StudyBook } from './study-book'

interface CertificatesSectionProps {
  locale: Locale
  label: string
  copy: Dictionary['certificates']
}

const tabId = (id: string) => `study-tab-${id}`
const PANEL_ID = 'study-book'

/**
 * The studies as a shelf of books running the full width of the screen,
 * with the picked one lying open underneath (`StudyBook`).
 *
 * The shelf is a canvas, so the same choice is also offered as a tab list
 * for keyboards and screen readers. It is visually hidden: focusing a tab
 * pulls its book off the shelf, which is the focus ring.
 */
export function CertificatesSection({ locale, label, copy }: CertificatesSectionProps) {
  const [selected, setSelected] = useState(0)
  const [tabFocus, setTabFocus] = useState<number | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const bookRef = useRef<HTMLDivElement>(null)

  const books = useMemo(
    () =>
      CERTIFICATES.map((certificate) => ({
        name: certificate.name[locale],
        spine: certificate.spine,
        kind: certificate.kind,
        // Open-ended or future ranges (`2024 → 2027`) are still under way.
        inProgress: certificate.year.includes('→'),
      })),
    [locale],
  )

  /** Opens a study; from the shelf, brings the book into view if it is not. */
  const open = (index: number, reveal: boolean) => {
    setSelected(index)
    if (!reveal) return
    const book = bookRef.current
    if (!book) return
    const { top } = book.getBoundingClientRect()
    // Only when the book has fallen mostly below the fold.
    if (top > window.innerHeight * 0.7) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      book.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    }
  }

  // `cert <id>` in the console opens the same book a click would.
  useConsoleSignal('openCertificate', ({ index }) => setSelected(index))

  // Arrow keys move along the shelf, as a tab list should.
  const onTabKey = (event: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    const edge = { Home: 0, End: CERTIFICATES.length - 1 }[event.key]
    if (step === undefined && edge === undefined) return
    event.preventDefault()
    const next = edge ?? (index + step! + CERTIFICATES.length) % CERTIFICATES.length
    setSelected(next)
    tabRefs.current[next]?.focus()
  }

  const certificate = CERTIFICATES[selected]

  return (
    <section
      id="certificados"
      className="px-6 pb-8 pt-24 lg:px-10 lg:pb-10 lg:pt-28"
    >
      <div className="mx-auto max-w-[73.75rem]">
        <SectionHeading label={label} className="mb-[1.125rem]" />
        <p className="text-pretty text-sm leading-[1.8] text-fg-faint">{copy.intro}</p>
      </div>

      {/* Edge to edge: out of the container and through the section's padding. */}
      <div className="-mx-6 mt-6 lg:-mx-10">
        <BookshelfArt
          label={copy.shelfLabel}
          books={books}
          focus={tabFocus}
          selected={selected}
          onSelect={(index) => open(index, true)}
          className="h-[13rem] w-full sm:h-[15rem]"
        />
      </div>

      <div role="tablist" aria-label={copy.book.tabs} className="sr-only">
        {CERTIFICATES.map((entry, index) => (
          <button
            key={entry.id}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            id={tabId(entry.id)}
            aria-selected={index === selected}
            aria-controls={PANEL_ID}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => open(index, false)}
            onKeyDown={(event) => onTabKey(event, index)}
            onFocus={() => setTabFocus(index)}
            onBlur={() => setTabFocus(null)}
          >
            {entry.name[locale]}
          </button>
        ))}
      </div>

      <div ref={bookRef} className="mx-auto mt-10 max-w-[73.75rem] scroll-mt-28">
        {certificate && (
          <StudyBook
            certificate={certificate}
            index={selected}
            locale={locale}
            copy={copy}
            id={PANEL_ID}
            tabId={tabId(certificate.id)}
          />
        )}
      </div>
    </section>
  )
}
