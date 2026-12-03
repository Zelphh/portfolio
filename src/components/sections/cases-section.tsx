import { SectionHeading } from '@/components/ui/section-heading'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'
import { CaseList } from './cases/case-list'

interface CasesSectionProps {
  locale: Locale
  label: string
  copy: Dictionary['cases']
}

/**
 * Work done at a job. Each case is a card with an ASCII animation, a short
 * summary and its headline numbers; the full problem → solution → result,
 * with the benchmark, opens in a dialog.
 */
export function CasesSection({ locale, label, copy }: CasesSectionProps) {
  return (
    <section
      id="cases"
      className="border-b border-dashed border-line px-6 py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-[73.75rem] grid-cols-[minmax(0,1fr)] gap-8">
        <SectionHeading label={label} />
        <p className="-mt-2 max-w-[64ch] text-[0.9375rem] leading-[1.75] text-fg-dim">
          {copy.intro}
        </p>
        <CaseList locale={locale} copy={copy} />
      </div>
    </section>
  )
}
