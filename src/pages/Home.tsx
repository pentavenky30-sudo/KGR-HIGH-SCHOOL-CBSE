import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Cpu,
  Sparkles,
} from 'lucide-react'
import { Hero } from '@/components/home/Hero'
import { Button } from '@/components/shared/Button'
import { Counter } from '@/components/shared/Counter'
import { CTASection } from '@/components/shared/CTASection'
import { LogoMark } from '@/components/shared/Logo'
import { Marquee } from '@/components/shared/Marquee'
import { ParallaxPhoto } from '@/components/shared/ParallaxPhoto'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { PhotoPlaceholder } from '@/components/shared/PhotoPlaceholder'
import { Reveal, Stagger, StaggerItem } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { YouTubeShowcase } from '@/components/shared/YouTubeShowcase'
import { achievements, school } from '@/data/school'
import {
  celebrationPhoto,
  classroomPhoto,
  computerLabPhoto,
  playgroundPhoto,
  yogaPhoto,
} from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

const tickerItems = [
  'CBSE Curriculum',
  'UKG to Class X',
  'NSEJS 2024',
  'RMO 2024',
  'Computer Lab · Broadband',
  '3,500+ Digital Library',
  'Composite Science Lab',
  'Basketball · Skating',
  'Kickboxing · Karate',
  'Music, Yoga & Dance',
  'IIT Preparation Programme',
]

const pillars = [
  {
    icon: BookOpen,
    title: 'Academic depth',
    text: 'A CBSE curriculum from pre-primary to Class X, with olympiad-level science and mathematics for students who want to go further.',
    href: '/academics',
  },
  {
    icon: Cpu,
    title: 'Practical learning',
    text: 'AI projects, laboratory work and computer practice that turn ideas into things students can actually do.',
    href: '/facilities',
  },
  {
    icon: Compass,
    title: 'Preparation with purpose',
    text: 'An IIT preparation programme for senior students, built alongside the regular school curriculum.',
    href: '/academics',
  },
  {
    icon: Sparkles,
    title: 'A wider education',
    text: 'Sport, music, yoga, celebrations and the everyday life of a campus where children are encouraged to take part.',
    href: '/student-life',
  },
]

const dayAtKgr = [
  {
    kicker: 'The morning',
    title: 'The work of thinking',
    text: 'Classrooms open onto the day’s work: explanations, questions, practice, and the quiet satisfaction of getting something right.',
    photo: classroomPhoto,
  },
  {
    kicker: 'The middle of the day',
    title: 'Room to explore',
    text: 'The computer laboratory and library give students room to follow a question — through research, projects and practical work.',
    photo: computerLabPhoto,
  },
  {
    kicker: 'After lessons',
    title: 'Energy, outdoors',
    text: 'On the playground and basketball court, energy finds an outlet. Music, yoga and school celebrations complete the week.',
    photo: playgroundPhoto,
  },
]

const stages = [
  {
    level: 'Pre-primary',
    title: 'The first steps',
    text: 'Language, number sense, play and the confidence to be part of a group.',
  },
  {
    level: 'Classes I–V',
    title: 'Foundations',
    text: 'Reading, writing, mathematics and enquiry — with attention to each child’s pace.',
  },
  {
    level: 'Classes VI–VIII',
    title: 'Widening the frame',
    text: 'More subjects, laboratory habits and the first serious taste of olympiad-level thinking.',
  },
  {
    level: 'Classes IX–X',
    title: 'The board years',
    text: 'Focused revision, board preparation and guidance for what comes after Class X.',
  },
]

function TickerRow() {
  return (
    <>
      {tickerItems.map((item) => (
        <span key={item} className="flex items-center">
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-ink">
            {item}
          </span>
          <span className="mx-6 text-[11px] text-ink/35" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </>
  )
}

export function Home() {
  usePageMeta(
    'KGR High School (CBSE) — Mothe, Jagtial',
    'KGR High School, Mothe, Jagtial — a CBSE school for pre-primary to Class X with a focus on academic depth, olympiad preparation, AI and practical learning.',
  )

  return (
    <>
      <Hero />

      <section className="border-y border-ink/10 bg-gold py-3.5" aria-label="School highlights">
        <Marquee speed={46}>
          <TickerRow />
        </Marquee>
      </section>

      <section className="section-pad relative overflow-hidden bg-paper">
        <div
          className="pointer-events-none absolute inset-0 grid-lines-dark opacity-60"
          aria-hidden="true"
        />
        <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="The KGR Standard"
              title={
                <>
                  A school should make a child feel{' '}
                  <span className="serif-accent text-blue">capable.</span>
                </>
              }
              intro={
                <>
                  KGR High School is a CBSE school in Mothe, Jagtial, teaching
                  children from pre-primary through Class X. The school’s work
                  is built around strong foundations, honest effort, and the
                  confidence to attempt difficult things.
                </>
              }
            />

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: 'Known by name',
                  text: 'A school community small enough for children to be seen and supported as individuals.',
                },
                {
                  title: 'Challenged with purpose',
                  text: 'Olympiad pathways, practical projects and preparation that looks beyond the next test.',
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-ink/15 pt-4">
                  <h3 className="text-[14px] font-bold tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.8] text-body">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-ink/10 bg-chalk/70 p-4">
              <LogoMark
                alt="Official KGR High School crest"
                className="h-14 w-auto md:h-16"
              />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                  Official School Motto
                </p>
                <p className="mt-1 font-display text-[1.25rem] italic leading-snug text-ink">
                  “{school.motto}”
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/about" variant="outline" arrow>
                About the school
              </Button>
              <Button to="/academics" variant="outline">
                Explore academics
              </Button>
              <Button to="/fees" variant="outline">
                Fees &amp; uniform
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <figure className="relative m-0">
                <div className="overflow-hidden rounded-[11rem_1.75rem_1.75rem_1.75rem] border border-ink/10">
                  <ParallaxPhoto
                    photo={classroomPhoto}
                    className="aspect-[4/5]"
                    strength={30}
                  />
                </div>
                <figcaption className="absolute -bottom-5 left-4 right-10 rounded-2xl border border-ink/10 bg-paper/95 p-4 shadow-card backdrop-blur-md md:left-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue">
                    A classroom at KGR
                  </p>
                  <p className="mt-1.5 text-[12px] font-semibold leading-snug text-ink">
                    Children at work, in the middle of a school day.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-chalk">
        <div className="container-x grid gap-0 py-12 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
          <div className="border-b border-ink/10 pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-8">
            <p className="font-semibold text-[clamp(2.8rem,4.6vw,4.2rem)] leading-none tracking-[-0.055em]">
              <Counter to={11} pad />
            </p>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
              Class levels
            </p>
            <p className="mt-1.5 max-w-[13rem] text-[11.5px] leading-relaxed text-body">
              Pre-primary through Class X, under one roof.
            </p>
          </div>

          <div className="border-b border-ink/10 py-8 md:border-b-0 md:border-r md:px-8 md:py-0 lg:py-0">
            <p className="font-semibold text-[clamp(2.8rem,4.6vw,4.2rem)] leading-none tracking-[-0.055em]">
              <Counter to={2} pad />
            </p>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
              Olympiad pathways
            </p>
            <p className="mt-1.5 max-w-[13rem] text-[11.5px] leading-relaxed text-body">
              NSEJS and RMO, with 2024 state-topper recognition.
            </p>
          </div>

          <div className="border-b border-ink/10 py-8 md:border-b-0 md:py-0 md:pr-8 lg:border-r lg:px-8">
            <p className="font-semibold text-[clamp(2.8rem,4.6vw,4.2rem)] leading-none tracking-[-0.055em]">
              <Counter to={2024} />
            </p>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
              Recognition year
            </p>
            <p className="mt-1.5 max-w-[13rem] text-[11.5px] leading-relaxed text-body">
              Including K. Thapaswi’s national-level RMO selection.
            </p>
          </div>

          <div className="pt-8 md:pt-8 lg:pl-8 lg:pt-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
              Find us
            </p>
            <p className="mt-3 text-[13px] font-semibold leading-[1.7] text-ink">
              Mothe, Jagtial
              <br />
              Telangana 505327
            </p>
            <Link
              to="/contact"
              className="group mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink"
            >
              Contact &amp; directions
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="What we value"
              title={
                <>
                  Four things we take{' '}
                  <span className="serif-accent text-blue">seriously.</span>
                </>
              }
              className="max-w-2xl"
            />
            <Reveal delay={0.1}>
              <p className="max-w-xs text-[12px] leading-relaxed text-body md:text-right">
                A school is more than a syllabus. These are the parts of KGR
                that shape the day.
              </p>
            </Reveal>
          </div>

          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <StaggerItem key={pillar.title} className="h-full">
                  <Link
                    to={pillar.href}
                    className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-6 transition-[border-color,background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-ink/25 hover:bg-chalk/60 hover:shadow-card"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-blue/[0.07] text-blue">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-body/35">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-10 text-[1.35rem] leading-tight tracking-[-0.035em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[12.5px] leading-[1.8] text-body">
                      {pillar.text}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70 transition-colors group-hover:text-ink">
                      Read more
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 grid-lines opacity-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-blue/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x section-pad relative grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow text-gold">Campus life</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-6 text-[clamp(2.5rem,4.5vw,4.1rem)] leading-[0.96] tracking-[-0.045em]">
                  One campus.
                  <br />
                  A whole{' '}
                  <span className="serif-accent text-gradient-gold">day.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-sm text-[13.5px] leading-[1.9] text-sky/60">
                  The rhythm of KGR is made of small, ordinary moments:
                  questions in a classroom, a project taking shape, a game on
                  the playground.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <Button
                  to="/student-life"
                  variant="ghost-light"
                  arrow
                  className="mt-8"
                >
                  Student life
                </Button>
              </Reveal>
              <Reveal delay={0.24}>
                <p className="mt-10 border-t border-white/10 pt-5 text-[10px] leading-relaxed text-paper/30">
                  Photographs from the school’s public website and its RMO-2024
                  announcement.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="space-y-14 lg:col-span-8 md:space-y-20">
            {dayAtKgr.map((item, index) => (
              <Reveal key={item.title} y={36}>
                <article>
                  <div className="relative overflow-hidden rounded-3xl border border-white/10">
                    <ParallaxPhoto
                      photo={item.photo}
                      className="aspect-[16/10]"
                      strength={26}
                    />
                    <span className="absolute left-4 top-4 z-10 rounded-full border border-white/25 bg-ink/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-paper/80 backdrop-blur-sm">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-[9rem_1fr] sm:gap-8">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold sm:pt-1.5">
                      {item.kicker}
                    </p>
                    <div>
                      <h3 className="text-[1.6rem] leading-tight tracking-[-0.035em] md:text-[1.9rem]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[13px] leading-[1.85] text-sky/60">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-chalk">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Academics"
              title={
                <>
                  A curriculum with a{' '}
                  <span className="serif-accent text-blue">long view.</span>
                </>
              }
              intro="CBSE learning from the earliest years to the board classes, with the foundations — and the ambition — that each stage needs."
            />
            <Reveal delay={0.1}>
              <Button to="/academics" variant="outline" arrow>
                All academics
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 border-b border-ink/15">
            {stages.map((stage, index) => (
              <Reveal key={stage.level} delay={index * 0.04}>
                <Link
                  to="/academics"
                  className="group grid grid-cols-[2.25rem_1fr_auto] items-start gap-4 border-t border-ink/15 py-6 transition-colors hover:bg-paper/60 md:grid-cols-[3rem_11rem_1fr_auto] md:items-center md:gap-6 md:py-7"
                >
                  <span className="text-[10px] font-bold tracking-[0.18em] text-blue/50">
                    0{index + 1}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue">
                    {stage.level}
                  </span>
                  <span className="col-span-2 md:col-span-1">
                    <span className="block text-[1.35rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                      {stage.title}
                    </span>
                    <span className="mt-1.5 block max-w-2xl text-[12.5px] leading-[1.75] text-body">
                      {stage.text}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 text-ink/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:mt-0"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 grid-lines opacity-35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x section-pad relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold">Achievements · 2024</p>
            </Reveal>
            <Reveal delay={0.05}>
              <p
                className="mt-8 select-none font-display text-[clamp(6rem,13vw,11rem)] leading-[0.75] text-outline"
                aria-hidden="true"
              >
                2024
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[0.98] tracking-[-0.045em]">
                Recognition,
                <br />
                <span className="serif-accent text-gradient-gold">earned.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[13.5px] leading-[1.9] text-sky/60">
                State-topper recognition in NSEJS and RMO, and a national-level
                RMO selection. Achievements are shown exactly as described in
                the school’s 2024 material.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Button
                to="/achievements"
                variant="ghost-light"
                arrow
                className="mt-8"
              >
                The full story
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Stagger className="grid gap-4">
              {achievements.items.map((item) => (
                <StaggerItem key={item.code}>
                  <Link
                    to="/achievements"
                    className="group block rounded-3xl border border-white/12 bg-white/[0.035] p-6 transition-colors hover:border-gold/40 hover:bg-white/[0.055] md:p-7"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold">
                          {item.code}
                        </span>
                        <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-paper/35">
                          {item.year}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-paper/25 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-sky/45">
                      {item.label}
                    </p>
                    <h3 className="mt-2 text-[1.3rem] leading-tight tracking-[-0.03em] md:text-[1.5rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-[12px] leading-[1.8] text-sky/55">
                      {item.description}
                    </p>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[10px] leading-relaxed text-paper/30">
                No rankings, percentages or additional awards are implied.
                Please ask the school office for the complete, current record.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="The campus"
              title={
                <>
                  Space to learn, play and{' '}
                  <span className="serif-accent text-blue">belong.</span>
                </>
              }
              intro="A computer laboratory, a library, classrooms and open ground for sport — the everyday spaces that make school feel like more than lessons."
            />
            <Reveal delay={0.1}>
              <Button to="/facilities" variant="outline" arrow>
                Explore facilities
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <Reveal className="md:col-span-7" y={24}>
              <Link
                to="/facilities"
                className="group relative block h-[22rem] overflow-hidden rounded-3xl md:h-full md:min-h-[28rem]"
              >
                <PhotoImage
                  photo={computerLabPhoto}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                      Learning
                    </p>
                    <p className="mt-1.5 font-display text-2xl italic text-paper">
                      The computer laboratory
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 text-paper">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>

            <div className="grid gap-4 md:col-span-5">
              <Reveal delay={0.05} y={24}>
                <Link
                  to="/facilities"
                  className="group relative block h-[13.5rem] overflow-hidden rounded-3xl"
                >
                  <PhotoImage
                    photo={classroomPhoto}
                    sizes="(min-width: 768px) 42vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper">
                    Classrooms
                  </p>
                </Link>
              </Reveal>
              <Reveal delay={0.1} y={24}>
                <Link
                  to="/facilities"
                  className="group relative block h-[13.5rem] overflow-hidden rounded-3xl"
                >
                  <PhotoImage
                    photo={playgroundPhoto}
                    sizes="(min-width: 768px) 42vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper">
                    Playground &amp; basketball
                  </p>
                </Link>
              </Reveal>
            </div>

            <Reveal className="md:col-span-5" delay={0.05} y={24}>
              <Link
                to="/student-life"
                className="group relative block h-[15rem] overflow-hidden rounded-3xl"
              >
                <PhotoImage
                  photo={yogaPhoto}
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper">
                  Yoga &amp; wellbeing
                </p>
              </Link>
            </Reveal>

            <Reveal className="md:col-span-7" delay={0.1} y={24}>
              <Link
                to="/student-life"
                className="group relative block h-[15rem] overflow-hidden rounded-3xl"
              >
                <PhotoImage
                  photo={celebrationPhoto}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-[0.16em] text-paper">
                  Celebrations &amp; community
                </p>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-ink/10 bg-mist">
        <div className="container-x section-pad">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Beyond the classroom"
              title={
                <>
                  A wider education,{' '}
                  <span className="serif-accent text-blue">on purpose.</span>
                </>
              }
              intro="Sport, music and the life of the school are not extras. They are part of how children learn to work with others, take turns and try."
            />
            <Reveal delay={0.1}>
              <Button to="/co-curricular" variant="outline" arrow>
                Co-Curricular Activities
              </Button>
            </Reveal>
          </div>

          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            <StaggerItem>
              <article className="h-full overflow-hidden rounded-3xl border border-ink/10 bg-paper">
                <div className="h-56 overflow-hidden">
                  <PhotoImage
                    photo={playgroundPhoto}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue">
                    Sport
                  </p>
                  <h3 className="mt-2 text-[1.35rem] tracking-[-0.03em]">
                    Movement &amp; teamwork
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.8] text-body">
                    Playgrounds and a basketball court give students a place to
                    compete, cooperate and burn off the day.
                  </p>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full overflow-hidden rounded-3xl border border-ink/10 bg-paper">
                <div className="h-56 overflow-hidden">
                  <PhotoPlaceholder
                    kind="music"
                    label="Music & performance"
                    note="School photograph to be added"
                    index="KGR"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue">
                    Music
                  </p>
                  <h3 className="mt-2 text-[1.35rem] tracking-[-0.03em]">
                    Music &amp; expression
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.8] text-body">
                    Music activities are part of school life — a space to
                    listen, practise and perform.
                  </p>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full overflow-hidden rounded-3xl border border-ink/10 bg-paper">
                <div className="h-56 overflow-hidden">
                  <PhotoImage
                    photo={celebrationPhoto}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue">
                    Community &amp; Events
                  </p>
                  <h3 className="mt-2 text-[1.35rem] tracking-[-0.03em]">
                    Celebrations &amp; stage
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.8] text-body">
                    South Indian drama, District Science Fair, festivals, and
                    safety demonstrations build confidence together.
                  </p>
                </div>
              </article>
            </StaggerItem>
          </Stagger>
        </div>

        <div className="container-x pb-16 pt-2">
          <div className="grid gap-10 rounded-4xl border border-ink/10 bg-paper p-6 shadow-card md:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow text-blue">Official School Video</p>
              <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.03] tracking-[-0.04em]">
                Experience KGR in{' '}
                <span className="serif-accent text-blue">motion.</span>
              </h3>
              <p className="mt-3 text-[13px] leading-[1.85] text-body">
                Watch the official KGR High School showcase video and follow our
                latest campus moments on Facebook, Instagram, and YouTube.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/co-curricular" variant="primary" size="sm" arrow>
                  Co-Curricular Activities
                </Button>
                <Button href={school.socials[2].href} variant="outline" size="sm">
                  YouTube @schsjgl7132
                </Button>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <YouTubeShowcase
                videoId={school.promoVideo.id}
                title={school.promoVideo.title}
                url={school.promoVideo.url}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-ink/10 py-4">
          <Marquee reverse speed={52}>
            {[
              'Basketball',
              'Kickboxing',
              'Skating',
              'South Indian Drama',
              'District Science Fair',
              'Yoga & Music',
              'Carrom & Chess',
              'Annual Day',
            ].map((item) => (
              <span key={item} className="flex items-center">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/45">
                  {item}
                </span>
                <span className="mx-7 h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      <CTASection />
    </>
  )
}
