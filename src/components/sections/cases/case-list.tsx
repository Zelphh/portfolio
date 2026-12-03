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
    <article className="group grid min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-xl border border-dashed border-line-strong bg-surface/60 transition-colors hover:border-line-bright">
      <div className="relative h-[13.5rem] overflow-hidden border-b border-line-soft bg-panel p-3 sm:h-[15rem]">
        <CaseArt art={study.art} label={study.artLabel[locale]} />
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

        <dl className="flex flex-wrap gap-x-7 gap-y-3">
          {study.highlights[locale].map((item) => (
            <div key={item.label} className="grid gap-0.5">
              <dt className="order-2 max-w-[13ch] text-[0.6875rem] leading-[1.4] tracking-[0.06em] text-fg-subtle">
                {item.label}
              </dt>
              <dd className="order-1 font-display text-[1.75rem] font-extrabold leading-none text-accent">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={onOpen}
          className="justify-self-start text-[0.8125rem] text-accent transition-colors hover:text-fg"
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

/** The case cards side by side, and the dialog of whichever is open. */
export function CaseList({ locale, copy }: CaseListProps) {
  const [open, setOpen] = useState<CaseStudy | null>(null)

  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[repeat(2,minmax(0,1fr))]">
        {CASES.map((study) => (
          <CaseCard
            key={study.id}
            study={study}
            locale={locale}
            copy={copy}
            onOpen={() => setOpen(study)}
          />
        ))}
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
