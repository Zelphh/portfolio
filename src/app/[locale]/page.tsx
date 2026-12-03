import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { AboutSection } from '@/components/sections/about-section'
import { CasesSection } from '@/components/sections/cases-section'
import { CertificatesSection } from '@/components/sections/certificates/certificates-section'
import { ContactSection } from '@/components/sections/contact-section'
import { ExperienceLog } from '@/components/sections/experience-section'
import { HeroSection } from '@/components/sections/hero-section'
// Seção "agora" desativada por enquanto.
// import { NowSection } from '@/components/sections/now/now-section'
import { ProjectsMoved } from '@/components/sections/projects/projects-moved'
import { SkillsSection } from '@/components/sections/skills/skills-section'
import { CommandDock } from '@/components/widgets/command-dock'
import { ConsoleBusProvider } from '@/components/widgets/console-bus'
import { getDictionary, otherLocale } from '@/i18n'
import { toLocale } from '@/i18n/config'
// import { fetchContributions } from '@/lib/github'

interface PageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: PageProps) {
  const locale = toLocale((await params).locale)
  const dictionary = getDictionary(locale)
  const { sections, a11y } = dictionary
  // Seção "agora" desativada por enquanto.
  // Read at build time, once per locale. Deliberately left uncached: CI keeps
  // `.next/cache`, so a cached response would freeze the graph across
  // builds. A failure leaves the graph out instead of failing the build.
  // const contributions = await fetchContributions()

  return (
    // Console commands reach the carousels, the bonfire and the footer board
    // through this provider, so it wraps the page rather than just the dock.
    // Everything inside stays server-rendered — it only passes children on.
    <ConsoleBusProvider>
      <div className="min-h-screen bg-ink text-[#c9c9c4]">
        <a
          href="#sobre"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          {a11y.skipToContent}
        </a>

        <SiteHeader
          locale={locale}
          labels={dictionary.nav}
          otherLanguageName={getDictionary(otherLocale(locale)).meta.ogAlt}
          switchLabel={a11y.switchLanguage}
        />

        <main>
          <HeroSection copy={dictionary.hero} />

          <AboutSection
            copy={dictionary.about}
            label={sections.sobre}
            coffeeLabel={a11y.coffee}
          />

          <ExperienceLog
            locale={locale}
            label={sections.experiencia}
            copy={dictionary.experience}
            grassLabel={a11y.grass}
          />

          <CasesSection
            locale={locale}
            label={sections.cases}
            copy={dictionary.cases}
          />

          <SkillsSection
            locale={locale}
            label={sections.skills}
            copy={dictionary.skills}
            logoLabelTemplate={a11y.logo}
          />

          <ProjectsMoved
            locale={locale}
            label={sections.projetos}
            copy={dictionary.projects}
          />

          <CertificatesSection
            locale={locale}
            label={sections.certificados}
            copy={dictionary.certificates}
          />

          {/* Seção "agora" desativada por enquanto.
          <NowSection
            locale={locale}
            label={sections.agora}
            copy={dictionary.now}
            contributions={contributions}
            contributionsLabel={a11y.contributions}
          />
          */}

          <ContactSection label={sections.contato} />
        </main>

        <SiteFooter copy={dictionary.footer} />

        <CommandDock
          locale={locale}
          terminal={dictionary.terminal}
          dock={dictionary.dock}
        />
      </div>
    </ConsoleBusProvider>
  )
}
