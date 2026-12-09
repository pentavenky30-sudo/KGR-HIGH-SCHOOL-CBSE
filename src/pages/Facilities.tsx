import { ArrowUpRight, Info } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoPlaceholder } from '@/components/shared/PhotoPlaceholder'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import type { Photo } from '@/data/media'
import {
  classroomPhoto,
  computerLabPhoto,
  fireDrillPhoto,
  playgroundPhoto,
  sciencePhoto,
  yogaPhoto,
} from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

type Facility = {
  title: string
  category: string
  text: string
  photo?: Photo
  placeholder?: 'library' | 'hostel'
}

const facilities: Facility[] = [
  {
    title: 'Computer laboratory',
    category: 'Learning',
    text: 'A well-equipped computer laboratory where students practise, build projects and learn to use technology with purpose.',
    photo: computerLabPhoto,
  },
  {
    title: 'Library',
    category: 'Learning',
    text: 'A spacious library supporting reading across subjects — and the independent habit of following a question.',
    placeholder: 'library',
  },
  {
    title: 'Classrooms',
    category: 'Everyday',
    text: 'The everyday rooms of the school: a place for explanation, practice, questions and the work of getting better.',
    photo: classroomPhoto,
  },
  {
    title: 'Playgrounds & basketball',
    category: 'Sport',
    text: 'Ample playgrounds for daily play, with a basketball court for practice and games.',
    photo: playgroundPhoto,
  },
  {
    title: 'Science & practical learning',
    category: 'Learning',
    text: 'Practical science, laboratory habits and hands-on activities that give ideas something physical to hold on to.',
    photo: sciencePhoto,
  },
  {
    title: 'Hostel',
    category: 'Living',
    text: 'The school lists a hostel facility for students. Availability, eligibility and daily arrangements should be confirmed with the office.',
    placeholder: 'hostel',
  },
]

export function Facilities() {
  usePageMeta(
    'Facilities — KGR High School (CBSE), Jagtial',
    'Campus facilities at KGR High School, Jagtial — computer laboratory, library, classrooms, playgrounds, basketball and hostel, with genuine school photographs.',
  )

  return (
    <>
      <PageHero
        kicker="Facilities"
        index="05"
        title={
          <>
            The spaces that make a{' '}
            <span className="serif-accent text-gradient-gold">
              school day.
            </span>
          </>
        }
        intro="A computer laboratory, a library, classrooms, open ground and a basketball court — the places where the school’s day actually happens."
        photo={playgroundPhoto}
        meta={[
          { label: 'Learning', value: 'Computer lab · Library · Classrooms' },
          { label: 'Sport', value: 'Playgrounds · Basketball' },
          { label: 'Living', value: 'Hostel — details to confirm' },
          { label: 'Campus', value: 'Mothe, Jagtial' },
        ]}
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="On campus"
              title={
                <>
                  Built for the ordinary{' '}
                  <span className="serif-accent text-blue">day.</span>
                </>
              }
              intro="Good facilities are not a list of features. They are the places a child uses on a Tuesday — and remembers years later."
            />
            <Reveal delay={0.1}>
              <p className="max-w-xs text-[11.5px] leading-relaxed text-body md:text-right">
                Genuine school photographs are used where available. Missing
                images are clearly marked placeholders.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <Reveal key={facility.title} delay={(index % 3) * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card">
                  <div className="relative h-56 overflow-hidden bg-mist">
                    {facility.photo ? (
                      <img
                        src={facility.photo.src}
                        alt={facility.photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    ) : (
                      <PhotoPlaceholder
                        kind={facility.placeholder}
                        label={facility.title}
                        note="School photograph to be added"
                        index={`FAC · 0${index + 1}`}
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/55 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                      {facility.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-[1.35rem] leading-tight tracking-[-0.035em]">
                        {facility.title}
                      </h3>
                      <span className="mt-1 text-[9px] font-bold tracking-[0.18em] text-body/30">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-[12.5px] leading-[1.85] text-body">
                      {facility.text}
                    </p>
                    {facility.title === 'Hostel' && (
                      <p className="mt-4 rounded-xl bg-gold/15 p-3 text-[10px] leading-relaxed text-body">
                        Details of the hostel facility are not published on this
                        site. Please ask the school office.
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/10 bg-chalk p-4">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                aria-hidden="true"
              />
              <p className="text-[11px] leading-relaxed text-body">
                Library and hostel photographs are designed placeholders because
                no suitable school photograph was available. Replace them in{' '}
                <code className="rounded bg-paper px-1.5 py-0.5 text-[10px] text-ink">
                  public/images
                </code>{' '}
                and update the content in one place. Facility availability and
                rules are confirmed by the school office.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <SectionHeading
            kicker="Beyond the room list"
            title={
              <>
                A campus with a{' '}
                <span className="serif-accent text-blue">pulse.</span>
              </>
            }
            intro="Facilities matter because of what happens in them. Sport, yoga, safety drills and the ordinary gatherings of school life use the same grounds every week."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Reveal>
              <figure className="relative overflow-hidden rounded-3xl border border-ink/10">
                <img
                  src={yogaPhoto.src}
                  alt={yogaPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-14 text-[11px] font-medium text-paper/80">
                  Yoga on the school grounds.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.06}>
              <figure className="relative overflow-hidden rounded-3xl border border-ink/10">
                <img
                  src={fireDrillPhoto.src}
                  alt={fireDrillPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-14 text-[11px] font-medium text-paper/80">
                  A fire safety demonstration on campus.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/student-life" variant="primary" arrow>
              Student life
            </Button>
            <Button to="/gallery" variant="outline">
              Photo gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-paper py-12">
        <div className="container-x flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue/10 text-blue">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-ink">
                Want to see the campus in person?
              </p>
              <p className="mt-1 max-w-xl text-[11.5px] leading-relaxed text-body">
                Visits are arranged through the school office. Please call before
                travelling — the official website lists two closing times.
              </p>
            </div>
          </div>
          <Button to="/contact" variant="outline" size="sm" arrow>
            Contact &amp; directions
          </Button>
        </div>
      </section>

      <CTASection
        kicker="Visit the campus"
        title="Walk the grounds. See the rooms."
        intro="A visit answers questions a photograph cannot. Arrange a time with the school office and see the campus for yourself."
      />
    </>
  )
}
