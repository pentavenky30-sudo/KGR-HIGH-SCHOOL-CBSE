import {
  Award,
  FlaskConical,
  Music,
  Shield,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { Marquee } from '@/components/shared/Marquee'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { PhotoPlaceholder } from '@/components/shared/PhotoPlaceholder'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { YouTubeShowcase } from '@/components/shared/YouTubeShowcase'
import type { Photo } from '@/data/media'
import {
  celebrationPhoto,
  educationalVisitPhoto,
  fireDrillPhoto,
  playgroundPhoto,
  sciencePhoto,
  yogaPhoto,
} from '@/data/media'
import { school } from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

type ActivitySection = {
  id: string
  kicker: string
  title: string
  icon: typeof Award
  description: string
  highlights: string[]
  photo?: Photo
  placeholder?: 'music' | 'cocurricular'
  photoNote?: string
}

const activitySections: ActivitySection[] = [
  {
    id: 'kickboxing',
    kicker: 'Martial Arts & Discipline',
    title: 'Kickboxing & Achievements',
    icon: Shield,
    description:
      'Kickboxing training builds agility, self-defence readiness, discipline, and mental resilience. Students represent KGR in structured coaching and competitive events.',
    highlights: [
      'Self-defence & agility training',
      'Competitive kickboxing participation',
      'Focus & physical discipline',
    ],
    placeholder: 'cocurricular',
    photoNote: 'Verified kickboxing photograph to be added when supplied by the school.',
  },
  {
    id: 'drama',
    kicker: 'Stage & Expression',
    title: 'South Indian Drama',
    icon: Sparkles,
    description:
      'Drama and thematic stage performances give students the confidence to collaborate, script, and communicate compelling ideas before audiences and regional panels.',
    highlights: [
      'South Indian drama participation',
      'Teamwork & stage confidence',
      'Storytelling & expression',
    ],
    photo: educationalVisitPhoto,
    photoNote: 'KGR students and faculty during an inter-school educational visit.',
  },
  {
    id: 'music',
    kicker: 'Performing Arts',
    title: 'Music & State-Level Selections',
    icon: Music,
    description:
      'Practised in our dedicated Music, Yoga & Dance Room with instruments and a DTS sound system, music training encourages vocal and instrumental talent — including state-level selections.',
    highlights: [
      'State-level music selections',
      'Vocal & instrumental practice',
      'DTS sound-equipped room',
    ],
    placeholder: 'music',
    photoNote: 'Verified music performance photograph to be added when supplied by the school.',
  },
  {
    id: 'science-fair',
    kicker: 'Inquiry & Models',
    title: 'District Science Fair',
    icon: FlaskConical,
    description:
      'Working alongside our Composite Science Lab, students build working models and investigative projects to showcase scientific thinking at the District Science Fair.',
    highlights: [
      'District Science Fair participation',
      'Hands-on working models',
      'Curiosity & practical innovation',
    ],
    photo: sciencePhoto,
    photoNote: 'A KGR student exploring science equipment in the school lab.',
  },
  {
    id: 'skating',
    kicker: 'Balance & Speed',
    title: 'Skating',
    icon: Zap,
    description:
      'Skating sessions on the school grounds develop core balance, coordination, speed control, and confidence through guided outdoor practice.',
    highlights: [
      'Dedicated skating practice',
      'Balance & motor coordination',
      'Part of KGR playground sports',
    ],
    photo: yogaPhoto,
    photoNote: 'Outdoor campus activity session at KGR High School (dedicated skating photo to be added).',
  },
  {
    id: 'basketball',
    kicker: 'Court & Athletics',
    title: 'Basketball & National Selections',
    icon: Trophy,
    description:
      'On KGR’s cemented playground basketball court, students train in teamwork, footwork, and competitive play — nurturing talent toward national-level selections.',
    highlights: [
      'National-level basketball selections',
      'Cemented campus basketball court',
      'Teamwork & tournament play',
    ],
    photo: playgroundPhoto,
    photoNote: 'Students playing basketball on the KGR High School playground court.',
  },
]

const galleryMoments = [
  { photo: playgroundPhoto, label: 'Sports · Basketball Court' },
  { photo: yogaPhoto, label: 'Wellbeing · Yoga Activities' },
  { photo: celebrationPhoto, label: 'Cultural · Campus Celebrations' },
  { photo: educationalVisitPhoto, label: 'Events · Outstation Educational Visit' },
  { photo: sciencePhoto, label: 'Science · Lab & Inquiry' },
  { photo: fireDrillPhoto, label: 'Campus · Safety Demonstration' },
]

export function CoCurricular() {
  usePageMeta(
    'Co-Curricular Activities — KGR High School (CBSE), Jagtial',
    'Co-curricular activities and achievements at KGR High School, Jagtial: Kickboxing, South Indian drama, Music and state-level selections, District Science Fair, Skating, and Basketball national selections.',
  )

  return (
    <>
      <PageHero
        kicker="Co-Curricular Activities"
        index="06"
        title={
          <>
            Character built beyond the{' '}
            <span className="serif-accent text-gradient-gold">textbook.</span>
          </>
        }
        intro="From kickboxing and basketball to South Indian drama, music, skating, and the District Science Fair — every child finds an arena to test their courage and skill."
        photo={celebrationPhoto}
        meta={[
          { label: 'Martial & Skate', value: 'Kickboxing · Karate · Skating' },
          { label: 'Stage & Sound', value: 'South Indian Drama · Music' },
          { label: 'Science', value: 'District Science Fair' },
          { label: 'Court Sport', value: 'Basketball & National Selections' },
        ]}
      />

      <section className="border-y border-ink/10 bg-gold py-3.5" aria-label="Co-curricular highlights">
        <Marquee speed={46}>
          {[
            'Kickboxing',
            'South Indian Drama',
            'Music · State Selections',
            'District Science Fair',
            'Skating',
            'Basketball · National Selections',
            'Yoga & Dance',
            'Indoor Carrom & Chess',
          ].map((item) => (
            <span key={item} className="flex items-center">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-ink">
                {item}
              </span>
              <span className="mx-6 text-[11px] text-ink/35" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Six active arenas"
              title={
                <>
                  Sport, stage, science &amp;{' '}
                  <span className="serif-accent text-blue">expression.</span>
                </>
              }
              intro="Every activity listed here reflects documented KGR High School programmes — without inventing unverified medal counts or rankings."
            />
            <Reveal delay={0.1}>
              <Button to="/facilities" variant="outline" arrow>
                Explore campus facilities
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activitySections.map((item, idx) => {
              const Icon = item.icon
              return (
                <Reveal key={item.id} delay={(idx % 3) * 0.05}>
                  <article
                    id={item.id}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card"
                  >
                    <div className="relative h-52 overflow-hidden bg-mist">
                      {item.photo ? (
                        <PhotoImage
                          photo={item.photo}
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <PhotoPlaceholder
                          kind={item.placeholder}
                          label={item.title}
                          note="School photograph to be added"
                          index={`ACT · 0${idx + 1}`}
                        />
                      )}
                      <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/60 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
                        {item.kicker}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[1.3rem] leading-tight tracking-[-0.03em]">
                          {item.title}
                        </h3>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue/[0.08] text-blue">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-3 flex-1 text-[12.5px] leading-[1.8] text-body">
                        {item.description}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="rounded-full border border-ink/10 bg-chalk px-2.5 py-1 text-[10px] font-semibold text-ink/75"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>

                      {item.photoNote && (
                        <p className="mt-4 text-[10px] leading-relaxed text-body/60">
                          {item.photoNote}
                        </p>
                      )}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Activity photo gallery"
              title={
                <>
                  Real moments from{' '}
                  <span className="serif-accent text-blue">KGR.</span>
                </>
              }
              intro="Sports, yoga, science, celebrations, and outstation educational visits captured on and beyond campus."
            />
            <Reveal delay={0.1}>
              <Button to="/gallery" variant="primary" arrow>
                Open full gallery
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryMoments.map((item, idx) => (
              <Reveal key={item.label} delay={(idx % 3) * 0.05}>
                <figure className="group relative overflow-hidden rounded-3xl border border-ink/10 bg-paper">
                  <PhotoImage
                    photo={item.photo}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent px-5 pb-4 pt-12 text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
                    {item.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Official video"
              title={
                <>
                  See KGR in{' '}
                  <span className="serif-accent text-blue">motion.</span>
                </>
              }
              intro="Watch KGR High School’s official video and explore student performances, campus events, and school life on our YouTube channel."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                href={school.socials[2].href}
                variant="outline"
                arrow
              >
                Visit YouTube @schsjgl7132
              </Button>
              <Button to="/student-life" variant="primary">
                Student Life
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <YouTubeShowcase
                videoId={school.promoVideo.id}
                title={school.promoVideo.title}
                url={school.promoVideo.url}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        kicker="Join the campus"
        title="Where talent finds a stage."
        intro="Ask the school office about sports training, arts rooms, and admissions from Pre-primary (UKG) through Class X."
      />
    </>
  )
}
