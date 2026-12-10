import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { Marquee } from '@/components/shared/Marquee'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { PhotoPlaceholder } from '@/components/shared/PhotoPlaceholder'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import {
  celebrationPhoto,
  educationalVisitPhoto,
  fireDrillPhoto,
  playgroundPhoto,
  yogaPhoto,
} from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

const lifeBlocks = [
  {
    title: 'Sport & movement',
    kicker: 'On the ground',
    text: 'Playgrounds and a basketball court are part of the weekly rhythm. Students play, practise, compete and learn what a team asks of them.',
    photo: playgroundPhoto,
  },
  {
    title: 'Yoga & wellbeing',
    kicker: 'A quieter register',
    text: 'Yoga sessions give students a different way to pay attention — to breathing, balance and the body after a long day of lessons.',
    photo: yogaPhoto,
  },
  {
    title: 'Celebrations & community',
    kicker: 'Together',
    text: 'Festivals, assemblies and school gatherings bring colour and company into the year. Children take part, not just watch.',
    photo: celebrationPhoto,
  },
]

export function StudentLife() {
  usePageMeta(
    'Student Life — KGR High School (CBSE), Jagtial',
    'Student life at KGR High School, Jagtial — sport, yoga, music, celebrations, tree planting and fire safety activities on campus.',
  )

  return (
    <>
      <PageHero
        kicker="Student Life"
        index="06"
        title={
          <>
            School is where life happens,{' '}
            <span className="serif-accent text-gradient-gold">too.</span>
          </>
        }
        intro="Between the lessons there is a whole other education: the game at break, the yoga mat, the music room, the festival, the tree planted with friends."
        photo={celebrationPhoto}
        meta={[
          { label: 'Sport', value: 'Playgrounds · Basketball' },
          { label: 'Wellbeing', value: 'Yoga sessions' },
          { label: 'Expression', value: 'Music activities' },
          { label: 'Community', value: 'Celebrations · Service' },
        ]}
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Not extras"
              title={
                <>
                  The part of school that stays with{' '}
                  <span className="serif-accent text-blue">you.</span>
                </>
              }
              intro="Sport, music and shared occasions are not a break from education. They are another way of learning how to be in the world."
            />
            <Reveal delay={0.1}>
              <div className="max-w-xs rounded-2xl border border-ink/10 bg-chalk p-4 text-[11.5px] leading-relaxed text-body md:text-right">
                Activity photographs are from the school’s public website. Music
                remains a designed placeholder until a school photograph is
                supplied.
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {lifeBlocks.map((block, index) => (
              <Reveal key={block.title} delay={(index % 2) * 0.06}>
                <article className="group h-full overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card">
                  <div className="relative h-64 overflow-hidden">
                    <PhotoImage
                      photo={block.photo}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/55 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                      {block.kicker}
                    </span>
                  </div>
                  <div className="p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-[1.5rem] leading-tight tracking-[-0.035em]">
                        {block.title}
                      </h3>
                      <span className="text-[9px] font-bold tracking-[0.18em] text-body/30">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-3 text-[12.5px] leading-[1.85] text-body">
                      {block.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.06}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card">
                <div className="relative h-64 overflow-hidden">
                  <PhotoPlaceholder
                    kind="music"
                    label="Music & performance"
                    note="School photograph to be added"
                    index="LIFE · 04"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-[1.5rem] leading-tight tracking-[-0.035em]">
                      Music &amp; expression
                    </h3>
                    <span className="text-[9px] font-bold tracking-[0.18em] text-body/30">
                      04
                    </span>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-[1.85] text-body">
                    Music activities are part of school life — a place to listen
                    closely, practise patiently and perform with others.
                  </p>
                  <p className="mt-auto pt-4 text-[9.5px] leading-relaxed text-body/50">
                    This card is intentionally a placeholder. No stock or
                    AI-generated ‘school’ photograph is used.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ink py-4 text-paper">
        <Marquee speed={48}>
          {[
            'Basketball',
            'Yoga',
            'Music',
            'Annual Day',
            'Festivals',
            'Tree Planting',
            'Fire Safety',
            'Teamwork',
            'Assembly',
            'Celebration',
          ].map((item) => (
            <span key={item} className="flex items-center">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-paper/50">
                {item}
              </span>
              <span className="mx-6 text-[10px] text-gold" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </section>

      <section className="section-pad bg-chalk">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">The year has a rhythm</p>
            <h2 className="mt-5 text-[clamp(2.1rem,3.9vw,3.4rem)] leading-[1.01] tracking-[-0.045em]">
              Occasions that make a school a{' '}
              <span className="serif-accent text-blue">community.</span>
            </h2>
            <p className="mt-6 text-[14px] leading-[1.9] text-body">
              Annual Day, festivals and the smaller gatherings of the year give
              children a reason to prepare, practise and stand together. The
              school also makes room for responsibility: a fire safety
              demonstration, a tree planted on campus, a job shared.
            </p>
            <div className="mt-7 space-y-3">
              {[
                'Annual Day and South Indian drama form part of the school’s creative calendar.',
                'Sports include basketball, football, volleyball, karate, kickboxing, skating, and kho-kho.',
                'Fire safety demonstrations and outstation educational visits build practical awareness.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  <p className="text-[12.5px] leading-relaxed text-body">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/co-curricular" variant="primary" arrow>
                Co-Curricular Activities
              </Button>
              <Button to="/gallery" variant="outline">
                See the photo gallery
              </Button>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-7 sm:grid-cols-2">
            <Reveal>
              <figure className="overflow-hidden rounded-3xl border border-ink/10">
                <PhotoImage
                  photo={educationalVisitPhoto}
                  sizes="(min-width: 1024px) 29vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
                <figcaption className="bg-paper px-4 py-3 text-[10px] font-medium text-body">
                  Students and faculty during an inter-school educational visit.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="grid gap-4">
                <figure className="overflow-hidden rounded-3xl border border-ink/10">
                  <PhotoImage
                    photo={fireDrillPhoto}
                    sizes="(min-width: 1024px) 29vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                  <figcaption className="bg-paper px-4 py-3 text-[10px] font-medium text-body">
                    A fire safety demonstration on campus.
                  </figcaption>
                </figure>
                <div className="rounded-3xl border border-ink/10 bg-paper p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                    School calendar
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-body">
                    For current dates, events and participation details, ask the
                    school office or check the official school website.
                  </p>
                  <a
                    href="https://kgrps.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink hover:text-blue"
                  >
                    Official school website
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        kicker="A full school life"
        title="There is more to see in person."
        intro="The grounds, the music room, the way students move between classes — arrange a visit and see the everyday life of the school."
      />
    </>
  )
}
