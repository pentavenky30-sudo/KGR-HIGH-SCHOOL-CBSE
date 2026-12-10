import { Award, ExternalLink, Medal, Sparkles } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { campusHero, rmoPosterPhoto } from '@/data/media'
import { achievements } from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

const reasons = [
  {
    icon: Sparkles,
    title: 'Beyond the syllabus',
    text: 'Olympiad questions ask students to use what they know in unfamiliar situations — the opposite of memorising a format.',
  },
  {
    icon: Medal,
    title: 'Learning to struggle well',
    text: 'A hard problem rewards patience. Students learn to sit with difficulty, try another route and come back to it.',
  },
  {
    icon: Award,
    title: 'A national benchmark',
    text: 'NSEJS and RMO place a student’s effort alongside peers across the country. Recognition at state level is a meaningful signal.',
  },
]

export function Achievements() {
  usePageMeta(
    'Achievements — KGR High School, Jagtial',
    'KGR High School achievements in 2024 — state-topper recognition in NSEJS and RMO, and K. Thapaswi’s national-level RMO-2024 selection.',
  )

  return (
    <>
      <PageHero
        kicker="Achievements"
        index="04"
        title={
          <>
            The result is the headline.
            <br />
            The habit is the{' '}
            <span className="serif-accent text-gradient-gold">story.</span>
          </>
        }
        intro="In 2024, KGR students earned state-topper recognition in the National Standard Examination in Junior Science and the Regional Mathematical Olympiad. One student went further."
        photo={campusHero}
        meta={[
          { label: 'Year', value: '2024' },
          { label: 'Science', value: 'NSEJS state-topper recognition' },
          { label: 'Mathematics', value: 'RMO state-topper recognition' },
          { label: 'National level', value: 'K. Thapaswi · RMO-2024' },
        ]}
      />

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="2024 · The record"
              title={
                <>
                  Two olympiad pathways.{' '}
                  <span className="serif-accent text-blue">Real work.</span>
                </>
              }
              intro="These are the achievements described in the school’s 2024 material — no rankings, percentages or additional awards have been added."
            />

            <div className="mt-10 space-y-5">
              {achievements.items.map((item, index) => (
                <Reveal key={item.code} delay={index * 0.06}>
                  <article className="group rounded-3xl border border-ink/10 bg-paper p-6 transition-[border-color,box-shadow] duration-300 hover:border-blue/30 hover:shadow-card md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/25 text-ink">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue">
                          {item.code}
                        </span>
                        <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-body/45">
                          {item.year}
                        </span>
                      </div>
                      <span className="rounded-full border border-ink/10 bg-chalk px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-body/60">
                        {item.label}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight tracking-[-0.035em]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.85] text-body">
                      {item.description}
                    </p>

                    {item.namedStudent && (
                      <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-[10px] font-extrabold text-gold">
                          KT
                        </span>
                        <div>
                          <p className="text-[12px] font-bold text-ink">
                            {item.namedStudent}
                          </p>
                          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-body/45">
                            Named in the school’s public RMO-2024 announcement
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 text-[10.5px] leading-relaxed text-body/60">
                The school’s public announcement also references IOQM-to-RMO
                selection in 2024. Please contact the school office for the
                complete and current record before republishing any claim.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <figure className="lg:sticky lg:top-28">
                <a
                  href={rmoPosterPhoto.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-3xl border border-ink/10 bg-chalk"
                >
                  <PhotoImage
                    photo={rmoPosterPhoto}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                  <div className="flex items-center justify-between gap-4 border-t border-ink/10 bg-paper px-5 py-4">
                    <figcaption className="text-[10px] leading-relaxed text-body">
                      The school’s public RMO-2024 announcement.
                    </figcaption>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-ink/40 transition-colors group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                </a>
                <p className="mt-3 text-[9.5px] leading-relaxed text-body/50">
                  Poster reproduced from the school’s public material. Names and
                  wording are shown as published.
                </p>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <SectionHeading
            kicker="Why it matters"
            title={
              <>
                Olympiads are a habit, not a{' '}
                <span className="serif-accent text-blue">trophy.</span>
              </>
            }
            intro="The value of an olympiad is not only the certificate. It is the kind of thinking a student has to practise to get there."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <Reveal key={reason.title} delay={index * 0.06}>
                  <div className="h-full rounded-3xl border border-ink/10 bg-paper p-6 md:p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-blue/[0.07] text-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-8 text-[1.3rem] leading-tight tracking-[-0.03em]">
                      {reason.title}
                    </h3>
                    <p className="mt-3 text-[12.5px] leading-[1.85] text-body">
                      {reason.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14">
        <div className="container-x">
          <div className="rounded-3xl border border-gold/40 bg-gold/[0.12] p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60">
                A note on the record
              </p>
              <p className="mt-2 text-[13px] font-semibold leading-relaxed text-ink">
                This page is limited to the 2024 achievements supplied to us.
                No student rank, mark, percentage, placement or award has been
                invented.
              </p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-body">
                For the full, current list of results, please ask the school
                office. Families should treat school-published records as the
                source of truth.
              </p>
            </div>
            <Button to="/contact" variant="primary" arrow className="mt-5 shrink-0 md:mt-0">
              Ask the office
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        kicker="Academic ambition"
        title="Could your child be next?"
        intro="Olympiad preparation starts with curiosity and a willingness to try. Talk to the school about the academic pathways available."
      />
    </>
  )
}
