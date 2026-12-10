import { ExternalLink, FileSpreadsheet, GraduationCap } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { computerLabPhoto } from '@/data/media'
import {
  resourceLinks,
  school,
  whatsappUrl,
} from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

export function Resources() {
  usePageMeta(
    'Homework & Student Resources — KGR High School, Jagtial',
    'KGR High School homework spreadsheets, fees and exam links, notices and downloads — official school resources in one place.',
  )

  return (
    <>
      <PageHero
        kicker="Homework & Resources"
        index="08"
        compact
        title={
          <>
            The school day,{' '}
            <span className="serif-accent text-gradient-gold">continued.</span>
          </>
        }
        intro="Homework sheets, exam links, notices and downloads — the official KGR resources in one place. No login required on this page."
        photo={computerLabPhoto}
      />

      <section className="border-b border-ink/10 bg-gold py-4">
        <div className="container-x flex items-start gap-3">
          <FileSpreadsheet
            className="mt-0.5 h-4 w-4 shrink-0 text-ink"
            aria-hidden="true"
          />
          <p className="text-[11.5px] font-semibold leading-relaxed text-ink/80">
            These links open the school’s own Google Sheets and official pages in
            a new tab. If a sheet is out of date, please contact the school
            office rather than relying on an old copy.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <SectionHeading
            kicker="Today’s homework"
            title={
              <>
                The right sheet for the right{' '}
                <span className="serif-accent text-blue">branch.</span>
              </>
            }
            intro="The school maintains separate homework sheets for its branches. Open the one that matches your child’s school."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {resourceLinks.homework.map((sheet, index) => (
              <Reveal key={sheet.school} delay={index * 0.06}>
                <a
                  href={sheet.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-chalk/60 p-6 transition-[transform,box-shadow,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-blue/30 hover:bg-paper hover:shadow-card md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-paper text-blue shadow-sm">
                      <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[9px] font-bold tracking-[0.18em] text-body/30">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                    {sheet.primary ? 'Homework sheet' : 'Branch sheet'}
                  </p>
                  <h3 className="mt-2 text-[1.4rem] leading-tight tracking-[-0.035em]">
                    {sheet.school}
                  </h3>
                  <p className="mt-3 flex-1 text-[12px] leading-[1.8] text-body">
                    {sheet.note}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                    Open the sheet
                    <ExternalLink
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-ink/10 bg-mist p-4 text-[11px] leading-relaxed text-body">
            The school website labels these as homework sheets for KGR, Vidyanagar
            and the Concept branch. Class-wise details live inside each sheet; this
            site does not copy or alter them.
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <SectionHeading
            kicker="Official school pages"
            title={
              <>
                Fees, exams and the{' '}
                <span className="serif-accent text-blue">office.</span>
              </>
            }
            intro="Links published by the school. Fee amounts are not reproduced on this website — the school office remains the source."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resourceLinks.schoolPortals.map((portal, index) => (
              <Reveal key={portal.title} delay={(index % 3) * 0.05}>
                <a
                  href={portal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-card"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-blue/[0.07] px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-blue">
                      {portal.tag}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-ink/30 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 text-[1.2rem] leading-snug tracking-[-0.03em]">
                    {portal.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[12px] leading-[1.8] text-body">
                    {portal.description}
                  </p>
                  <span className="mt-5 text-[9px] font-bold uppercase tracking-[0.16em] text-ink/50">
                    Open on the school site ↗
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="For study"
              title={
                <>
                  A few good places to{' '}
                  <span className="serif-accent text-blue">look.</span>
                </>
              }
              intro="Official curriculum and textbook resources for students and parents who want to go straight to the source."
            />

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/10 bg-chalk p-4">
              <GraduationCap
                className="mt-0.5 h-5 w-5 shrink-0 text-blue"
                aria-hidden="true"
              />
              <p className="text-[11.5px] leading-relaxed text-body">
                This website does not have a student login. Links here open
                official school, CBSE or NCERT resources in a new tab.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {resourceLinks.conceptResources.map((resource, index) => (
                <Reveal key={resource.title} delay={index * 0.04}>
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-6 py-5"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-[9px] font-bold tracking-[0.18em] text-blue/50">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-[14px] font-bold tracking-[-0.015em] text-ink">
                          {resource.title}
                        </h3>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-body">
                          {resource.description}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="mt-1 h-4 w-4 shrink-0 text-ink/25 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-ink p-5 text-paper sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12px] font-bold">Looking for fee &amp; uniform info?</p>
                <p className="mt-1 text-[10.5px] leading-relaxed text-paper/55">
                  View our transparent fees notice or ask the office directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button to="/fees" variant="ghost-light" size="sm">
                  Fees &amp; Uniform
                </Button>
                <Button
                  href={whatsappUrl(
                    'Hello KGR High School, I need help finding a homework or school resource link.',
                  )}
                  variant="gold"
                  size="sm"
                  className="shrink-0"
                >
                  Ask on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-mist py-10">
        <div className="container-x text-[10.5px] leading-relaxed text-body/60">
          <p>
            External links belong to their respective owners. The school’s
            spreadsheet links and portal are maintained by the school; this
            website only points to them. Website:{' '}
            <a
              href={school.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-ink/20 underline-offset-2"
            >
              {school.websiteDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <CTASection
        kicker="Still stuck?"
        title="A person can answer faster than a page."
        intro="Call or WhatsApp the school office for current homework, fee, exam or document information."
      />
    </>
  )
}
