import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { campusEntrance, campusHero, celebrationPhoto } from '@/data/media'
import { school } from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

type Fact = {
  label: string
  value: string
  telugu?: boolean
  link?: string
}

const facts: Fact[] = [
  { label: 'School', value: 'KGR High School (CBSE)' },
  { label: 'Motto', value: school.motto },
  { label: 'Telugu name', value: school.teluguName, telugu: true },
  { label: 'Affiliation', value: `CBSE · No. ${school.affiliationNo}` },
  { label: 'Classes', value: 'Pre-primary (UKG) to Class X' },
  {
    label: 'Campus',
    value:
      '4-65/2/A, opposite petrol bunk, Gollapally Road, Mothe, Jagtial, Telangana 505327',
  },
  { label: 'Website', value: school.websiteDisplay, link: school.website },
]

const values = [
  {
    icon: BookOpen,
    title: 'Foundations first',
    text: 'Reading, writing, number sense and the habit of asking why. A child who has these can go almost anywhere.',
  },
  {
    icon: Target,
    title: 'Attempt hard things',
    text: 'Olympiad problems, practical projects and ambitious questions teach children that difficulty is not a stop sign.',
  },
  {
    icon: Users,
    title: 'A human school',
    text: 'Children are known by name. Effort is noticed, participation is encouraged, and school remains a place people belong.',
  },
]

export function About() {
  usePageMeta(
    'About the School — KGR High School (CBSE), Jagtial',
    'About KGR High School, Mothe, Jagtial — a CBSE school for pre-primary to Class X, its approach, campus and affiliation details.',
  )

  return (
    <>
      <PageHero
        kicker="About the school"
        index="01"
        title={
          <>
            Known by name.
            <br />
            Challenged by{' '}
            <span className="serif-accent text-gradient-gold">design.</span>
          </>
        }
        intro="KGR High School is a CBSE school in Mothe, Jagtial, teaching children from pre-primary through Class X. This is what the school says about itself — and what it is trying to do."
        photo={campusEntrance}
        meta={[
          { label: 'Curriculum', value: 'CBSE, New Delhi' },
          { label: 'Classes', value: 'Pre-primary to Class X' },
          { label: 'Campus', value: 'Mothe, Jagtial' },
          { label: 'Affiliation No.', value: school.affiliationNo },
        ]}
      />

      <section className="section-pad relative overflow-hidden bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="The school, plainly"
              title={
                <>
                  A CBSE school with a{' '}
                  <span className="serif-accent text-blue">local home.</span>
                </>
              }
            />

            <div className="mt-8 space-y-5 text-[14px] leading-[1.95] text-body md:text-[15px]">
              <p>
                KGR High School sits on Gollapally Road in Mothe, Jagtial,
                opposite the petrol bunk. It teaches children from pre-primary
                through Class X under the CBSE curriculum. The school’s Telugu
                name is{' '}
                <span className="font-telugu font-semibold text-ink">
                  {school.teluguName}
                </span>
                .
              </p>
              <p>
                Ask what the school is trying to do, and the answer is not
                complicated: give children a strong academic foundation, then
                give them reasons to use it. A science olympiad. A mathematics
                problem that takes time. A practical project. A game. A
                performance. The confidence that comes from attempting
                something difficult and seeing it through.
              </p>
              <p>
                The school’s public material highlights a computer laboratory,
                a spacious library and ample playgrounds, alongside olympiad
                successes in NSEJS and RMO and an IIT preparation programme for
                senior students. Those are the concrete things KGR points to.
                The rest is the everyday work of a school: teaching well,
                noticing children, and keeping the door open to families.
              </p>
            </div>

            <div className="mt-10 border-l-2 border-gold pl-6">
              <p className="font-display text-[clamp(1.5rem,2.6vw,2rem)] italic leading-[1.35] text-ink">
                “A good school does two things at once: it steadies a child,
                and it stretches them.”
              </p>
              <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-body/50">
                The KGR Standard — our design brief for this site
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/academics" variant="primary" arrow>
                How academics work
              </Button>
              <Button to="/facilities" variant="outline">
                See the campus
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-4xl border border-ink/10 bg-chalk">
                <div className="relative h-56 overflow-hidden">
                  <PhotoImage
                    photo={campusHero}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                  <p className="absolute bottom-5 left-5 text-[9px] font-bold uppercase tracking-[0.2em] text-paper/80">
                    The school building
                  </p>
                </div>

                <div className="p-6 md:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
                    School fact sheet
                  </p>
                  <dl className="mt-5 space-y-4">
                    {facts.map((item) => (
                      <div
                        key={item.label}
                        className="grid gap-1 border-b border-ink/10 pb-4 last:border-0 last:pb-0"
                      >
                        <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-body/45">
                          {item.label}
                        </dt>
                        <dd
                          className={
                            item.telugu
                              ? 'font-telugu text-[13px] font-semibold leading-relaxed text-ink'
                              : 'text-[12.5px] font-semibold leading-[1.7] text-ink'
                          }
                        >
                          {item.link ? (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-ink/20 underline-offset-2 hover:decoration-ink"
                            >
                              {item.value} ↗
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 rounded-xl bg-gold/15 p-3 text-[10px] leading-relaxed text-body">
                    The affiliation number is reproduced from school-published
                    material. Please verify current status with the school office
                    or the CBSE directory.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <SectionHeading
            kicker="What we hold ourselves to"
            title={
              <>
                Three beliefs behind the{' '}
                <span className="serif-accent text-blue">work.</span>
              </>
            }
            intro="These are the principles this website is built around — a clear standard for what a school experience should feel like."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="h-full rounded-3xl border border-ink/10 bg-paper p-6 md:p-7">
                    <div className="flex items-start justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-blue/[0.07] text-blue">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-body/30">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-9 text-[1.4rem] leading-tight tracking-[-0.035em]">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.85] text-body">
                      {value.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-ink/10">
                <PhotoImage
                  photo={celebrationPhoto}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="eyebrow text-blue">A school and its town</p>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.02] tracking-[-0.045em]">
              Rooted in Mothe.
              <br />
              Open to the{' '}
              <span className="serif-accent text-blue">world.</span>
            </h2>
            <p className="mt-6 text-[14px] leading-[1.9] text-body">
              Jagtial is home to the school, and the school is part of the
              town’s daily life. Families come from Mothe and around it. The
              CBSE curriculum gives students a national framework; the school
              gives them a local place to belong.
            </p>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-ink/10 bg-chalk p-4">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-blue"
                aria-hidden="true"
              />
              <div>
                <p className="text-[12.5px] font-semibold leading-relaxed text-ink">
                  {school.addressLines.join(', ')}
                </p>
                <a
                  href={school.mapDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue hover:text-blue-deep"
                >
                  Get directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist py-12">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue/10 text-blue">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-ink">
                Affiliation No. {school.affiliationNo}
              </p>
              <p className="mt-1 max-w-xl text-[11.5px] leading-relaxed text-body">
                As published by the school. Verify current affiliation status
                through the{' '}
                <a
                  href={school.cbseDirectory}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline decoration-ink/20 underline-offset-2"
                >
                  CBSE school directory
                </a>{' '}
                or the school office before relying on it.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink"
          >
            Contact the school
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTASection
        kicker="See for yourself"
        title="A website can only tell you so much."
        intro="The school makes sense in person: the classrooms, the playground, the way a teacher greets a child. Arrange a visit through the office."
      />
    </>
  )
}
