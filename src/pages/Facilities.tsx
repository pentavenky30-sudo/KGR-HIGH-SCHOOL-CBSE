import { ArrowUpRight, Info } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import type { Photo } from '@/data/media'
import {
  classroomPhoto,
  computerLabPhoto,
  fireDrillPhoto,
  hostelIllustration,
  indoorGamesIllustration,
  libraryIllustration,
  playgroundIllustration,
  playgroundPhoto,
  sciencePhoto,
  yogaPhoto,
} from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

type Facility = {
  title: string
  category: string
  text: string
  highlights: string[]
  photo: Photo
  note?: string
}

const coreFacilities: Facility[] = [
  {
    title: 'Computer Laboratory',
    category: 'Digital Learning',
    text: 'A well-equipped computer laboratory supporting hands-on computing practice, research, and guided digital learning across classes.',
    highlights: [
      'Well-equipped computer laboratory',
      'Broadband internet connection',
      'Digital learning facilities',
    ],
    photo: computerLabPhoto,
  },
  {
    title: 'Playgrounds',
    category: 'Outdoor Sports',
    text: 'Spacious outdoor school sports grounds for football, basketball, volleyball, kho-kho, karate, skating, weight lifting, and archery (in planning).',
    highlights: [
      'Basketball',
      'Football',
      'Volleyball',
      'Weight lifting',
      'Kho-kho',
      'Karate',
      'Skating',
      'Archery (in planning)',
    ],
    photo: playgroundIllustration,
    note: 'Illustrative sports ground image inspired by the KGR playground reference (not an actual KGR photograph). See “Campus in action” below for an actual KGR basketball court photo.',
  },
  {
    title: 'Music, Yoga & Dance Room',
    category: 'Arts & Wellbeing',
    text: 'A dedicated creative and wellness space bringing together instrumental music, rhythmic dance, and regular yoga sessions.',
    highlights: [
      'Musical instruments',
      'Dedicated dance room',
      'DTS sound system',
      'Yoga activities',
    ],
    photo: yogaPhoto,
    note: 'Actual KGR photograph showing students participating in a yoga session on campus.',
  },
  {
    title: 'Library & Digital Library',
    category: 'Reading & Research',
    text: 'A spacious reading environment with stocked bookshelves, dedicated reading tables, and digital library stations housing more than 3,500 titles.',
    highlights: [
      'More than 3,500 titles in the digital library',
      'Reading tables & print collection',
      'Quiet study atmosphere',
    ],
    photo: libraryIllustration,
    note: 'Illustrative library image representing the 3,500+ title digital and print reading environment (not an actual KGR photograph).',
  },
  {
    title: 'Composite Science Lab',
    category: 'Practical Science',
    text: 'Hands-on laboratory facilities built to connect classroom science concepts with real experiments, observation, and scientific curiosity.',
    highlights: [
      'Science learning',
      'Practical activities',
      'Curiosity and innovation',
    ],
    photo: sciencePhoto,
  },
  {
    title: 'Indoor Games Hall',
    category: 'Mind & Focus',
    text: 'A spacious indoor recreation hall with separate tables for chess, carrom, and indoor activities that build focus and friendly teamwork.',
    highlights: ['Carrom', 'Chess', 'Dedicated indoor game tables'],
    photo: indoorGamesIllustration,
    note: 'Illustrative indoor games hall image showing separate chess and carrom tables (not an actual KGR photograph).',
  },
]

const additionalSpaces: Facility[] = [
  {
    title: 'Classrooms',
    category: 'Everyday Learning',
    text: 'Focused, structured classrooms from Pre-primary to Class X — the everyday home of explanation, practice, and discussion.',
    highlights: ['Pre-primary (UKG) to Class X', 'CBSE aligned'],
    photo: classroomPhoto,
  },
  {
    title: 'Hostel Facility',
    category: 'Residential',
    text: 'A welcoming residential school hostel offering clean student accommodation, beds, individual study tables, and supervised daily routines alongside Day Scholar enrollment.',
    highlights: [
      'Clean student accommodation',
      'Beds & study tables',
      'Day Scholar & Hostel enquiry',
    ],
    photo: hostelIllustration,
    note: 'Illustrative hostel accommodation image showing a clean residential study-and-sleep setup (not an actual KGR photograph). Availability and rules are confirmed by the school office.',
  },
]

function FacilityCard({
  facility,
  index,
}: {
  facility: Facility
  index: number
}) {
  const isIllustrative = Boolean(facility.photo.illustrative)

  return (
    <Reveal delay={(index % 3) * 0.05}>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
          <PhotoImage
            photo={facility.photo}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/65 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
            {facility.category}
          </span>
          <span
            className={
              isIllustrative
                ? 'absolute right-4 top-4 rounded-full border border-gold/50 bg-ink/75 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.14em] text-gold backdrop-blur-sm'
                : 'absolute right-4 top-4 rounded-full border border-white/25 bg-blue-deep/80 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.14em] text-paper backdrop-blur-sm'
            }
          >
            {isIllustrative ? 'Illustrative image' : 'Actual KGR photo'}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[1.35rem] leading-tight tracking-[-0.035em]">
              {facility.title}
            </h3>
            <span className="mt-1 text-[9px] font-bold tracking-[0.18em] text-body/35">
              0{index + 1}
            </span>
          </div>

          <p className="mt-3 text-[12.5px] leading-[1.8] text-body">
            {facility.text}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5 pt-1">
            {facility.highlights.map((item) => {
              const planning = item.toLowerCase().includes('planning')
              return (
                <li
                  key={item}
                  className={
                    planning
                      ? 'rounded-full border border-gold/60 bg-gold/20 px-2.5 py-1 text-[10px] font-bold text-ink'
                      : 'rounded-full border border-ink/10 bg-chalk px-2.5 py-1 text-[10px] font-semibold text-ink/75'
                  }
                >
                  {item}
                </li>
              )
            })}
          </ul>

          {facility.note && (
            <p className="mt-4 rounded-xl bg-mist px-3 py-2 text-[10.5px] leading-relaxed text-body/85">
              {facility.note}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export function Facilities() {
  usePageMeta(
    'Infrastructure Facilities — KGR High School (CBSE), Jagtial',
    'Explore KGR High School campus facilities: Computer Laboratory with broadband, Playgrounds (football, basketball, volleyball, karate, skating, kho-kho, weight lifting, archery in planning), Music/Yoga/Dance Room with DTS sound, 3,500+ title Digital Library, Composite Science Lab, Indoor Games Hall, and Hostel.',
  )

  return (
    <>
      <PageHero
        kicker="Infrastructure Facilities"
        index="05"
        title={
          <>
            The spaces that make a{' '}
            <span className="serif-accent text-gradient-gold">
              school day.
            </span>
          </>
        }
        intro="From a broadband-enabled computer laboratory and a 3,500+ title digital library to composite science labs, outdoor sports grounds, indoor games halls, and student hostel facilities."
        photo={playgroundPhoto}
        meta={[
          { label: 'Digital & Science', value: 'Computer Lab · Composite Science Lab' },
          { label: 'Library', value: '3,500+ digital titles' },
          { label: 'Sports & Indoor', value: 'Football, Basketball · Chess & Carrom' },
          { label: 'Living', value: 'Day Scholar · Hostel facility' },
        ]}
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Campus infrastructure"
              title={
                <>
                  Built for curiosity,{' '}
                  <span className="serif-accent text-blue">skill &amp; play.</span>
                </>
              }
              intro="Core learning, creative, sporting, and residential environments supporting KGR High School students in Mothe, Jagtial."
            />
            <Reveal delay={0.1}>
              <p className="max-w-xs text-[11.5px] leading-relaxed text-body md:text-right">
                Each facility card clearly distinguishes{' '}
                <strong className="text-ink">Actual KGR photos</strong> from{' '}
                <strong className="text-ink">Illustrative images</strong>.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {coreFacilities.map((facility, index) => (
              <FacilityCard
                key={facility.title}
                facility={facility}
                index={index}
              />
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {additionalSpaces.map((facility, index) => (
              <FacilityCard
                key={facility.title}
                facility={facility}
                index={coreFacilities.length + index}
              />
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/10 bg-chalk p-4">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                aria-hidden="true"
              />
              <p className="text-[11.5px] leading-relaxed text-body">
                <strong>Transparency note:</strong> Photographs for the Computer
                Laboratory, Composite Science Lab, Classrooms, Yoga activities,
                and Basketball court are actual photographs from KGR High School.
                Images shown on the Library &amp; Digital Library, Playgrounds
                (football &amp; sports ground), Indoor Games Hall, and Hostel
                cards are AI-created <strong>illustrative images</strong> used
                to represent those environments visually and are not claimed as
                actual KGR school photographs.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <SectionHeading
            kicker="Campus in action"
            title={
              <>
                A campus with a{' '}
                <span className="serif-accent text-blue">pulse.</span>
              </>
            }
            intro="Actual photographs from the KGR High School campus showing basketball on the school court, outdoor yoga sessions, and fire safety awareness."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Reveal>
              <figure className="relative overflow-hidden rounded-3xl border border-ink/10">
                <PhotoImage
                  photo={playgroundPhoto}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-14 text-[11px] font-medium text-paper/85">
                  Actual KGR photo · Basketball on the school playground.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.05}>
              <figure className="relative overflow-hidden rounded-3xl border border-ink/10">
                <PhotoImage
                  photo={yogaPhoto}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-14 text-[11px] font-medium text-paper/85">
                  Actual KGR photo · Yoga activities on the KGR campus.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="relative overflow-hidden rounded-3xl border border-ink/10">
                <PhotoImage
                  photo={fireDrillPhoto}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-14 text-[11px] font-medium text-paper/85">
                  Actual KGR photo · Fire safety awareness demonstration at school.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/co-curricular" variant="primary" arrow>
              Co-Curricular Activities
            </Button>
            <Button to="/gallery" variant="outline">
              Photo Gallery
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
        intro="Arrange a visit with the school office to tour the computer lab, digital library, science lab, playgrounds, and hostel in person."
      />
    </>
  )
}
