'use client'

import { useState } from 'react'
import { CaseArt } from '@/components/ascii'
import { CASES, type CaseStudy } from '@/content/cases'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'
import { CaseDialog } from './case-dialog'

interface CaseListProps {
  locale: Locale
  copy: Dictionary['cases']
}

function CaseCard({
  study,
  locale,
  copy,
  onOpen,
}: {
  study: CaseStudy
  locale: Locale
  copy: Dictionary['cases']
  onOpen: () => void
}) {
  return (
    // A subgrid: each part of the card sits on a row shared with the card
    // beside it, so the numbers and the link line up whatever the summary's
    // length. Padding lives on the parts, since the rows cannot have their own.
    <article className="group relative row-span-5 grid min-w-0 grid-rows-subgrid gap-0 overflow-hidden rounded-xl border border-dashed border-line-strong bg-surface/60 transition-colors hover:border-line-bright">
      <div className="relative h-[13.5rem] overflow-hidden border-b border-line-soft bg-panel p-3 sm:h-[15rem]">
        <CaseArt art={study.art} label={study.artLabel[locale]} locale={locale} />
      </div>

      <div className="grid content-start gap-1.5 px-6 pt-6 lg:px-7 lg:pt-7">
        <span className="text-[0.6875rem] uppercase tracking-[0.22em] text-fg-fainter">
          {study.company}
        </span>
        <h3 className="font-display text-[1.375rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-fg">
          {study.title[locale]}
        </h3>
      </div>

      <p className="px-6 pt-5 text-[0.9375rem] leading-[1.75] text-fg-muted lg:px-7">
        {study.summary[locale]}
      </p>

      <dl className="grid grid-cols-3 content-start gap-x-4 gap-y-4 px-6 pt-5 sm:flex sm:flex-wrap sm:gap-x-9 lg:px-7">
        {study.highlights?.[locale].map((item) => (
          <div key={item.label} className="grid content-start gap-0.5">
            <dt className="order-2 text-balance text-[0.6875rem] sm:max-w-[20ch] leading-[1.4] tracking-[0.06em] text-fg-subtle">
              {item.label}
            </dt>
            <dd className="order-1 font-display text-[1.75rem] font-extrabold leading-none text-accent">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="px-6 pb-6 pt-6 lg:px-7 lg:pb-7">
        {/* Its `after` covers the whole card, so a click anywhere opens
            the case while keyboards and screen readers still get one button. */}
        <button
          type="button"
          onClick={onOpen}
          className="text-[0.8125rem] text-accent transition-colors after:absolute after:inset-0 after:cursor-pointer after:rounded-xl after:content-[''] group-hover:text-fg"
        >
          {copy.readMore}{' '}
          <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </article>
  )
}

/** Links on a card, raised above the card-wide button so they stay clickable. */
function CaseLinks({ study, locale }: { study: CaseStudy; locale: Locale }) {
  if (!study.links?.length) return null
  return (
    <ul className="relative z-10 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem]">
      {study.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="text-fg-subtle transition-colors hover:text-accent"
          >
            {link.label[locale]} <span aria-hidden>↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * A case on a row of its own, across both columns: the art on one side,
 * the text on the other. Used for the last card when the count is odd.
 */
function WideCaseCard({
  study,
  locale,
  copy,
  onOpen,
}: {
  study: CaseStudy
  locale: Locale
  copy: Dictionary['cases']
  onOpen: () => void
}) {
  return (
    <article className="group relative grid min-w-0 overflow-hidden rounded-xl border border-dashed border-line-strong bg-surface/60 transition-colors hover:border-line-bright lg:col-span-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="relative h-[13.5rem] overflow-hidden border-b border-line-soft bg-panel p-3 sm:h-[15rem] lg:h-auto lg:min-h-[17rem] lg:border-b-0 lg:border-r">
        <CaseArt art={study.art} label={study.artLabel[locale]} locale={locale} />
      </div>

      <div className="grid content-start gap-5 p-6 lg:p-7">
        <div className="grid gap-1.5">
          <span className="text-[0.6875rem] uppercase tracking-[0.22em] text-fg-fainter">
            {study.company}
          </span>
          <h3 className="font-display text-[1.375rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-fg">
            {study.title[locale]}
          </h3>
        </div>

        <p className="text-[0.9375rem] leading-[1.75] text-fg-muted">
          {study.summary[locale]}
        </p>

        <CaseLinks study={study} locale={locale} />

        <div className="pt-1">
          <button
            type="button"
            onClick={onOpen}
            className="text-[0.8125rem] text-accent transition-colors after:absolute after:inset-0 after:cursor-pointer after:rounded-xl after:content-[''] group-hover:text-fg"
          >
            {copy.readMore}{' '}
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}

/** The case cards side by side, and the dialog of whichever is open. */
export function CaseList({ locale, copy }: CaseListProps) {
  const [open, setOpen] = useState<CaseStudy | null>(null)

  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
        {CASES.map((study, i) => {
          // An odd one out takes the last row whole instead of half of it.
          const Card = CASES.length % 2 === 1 && i === CASES.length - 1 ? WideCaseCard : CaseCard
          return (
            <Card
              key={study.id}
              study={study}
              locale={locale}
              copy={copy}
              onOpen={() => setOpen(study)}
            />
          )
        })}
      </div>

      {open && (
        <CaseDialog
          study={open}
          locale={locale}
          copy={copy}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  )
}
