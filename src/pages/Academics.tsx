import {
  BookOpen,
  Cpu,
  FlaskConical,
  GraduationCap,
  Trophy,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Stagger, StaggerItem } from '@/components/shared/Reveal'
import { classroomPhoto, sciencePhoto } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

const stages = [
  {
    level: 'Pre-primary',
    range: 'The first steps',
    text: 'A gentle, structured beginning: language, number sense, play and the confidence to be part of a group.',
    focus: ['Language', 'Number sense', 'Play', 'Routine'],
  },
  {
    level: 'Classes I–V',
    range: 'Foundations',
    text: 'The core habits of school — reading, writing, mathematics and enquiry — with attention to each child’s pace.',
    focus: ['Reading', 'Writing', 'Mathematics', 'Enquiry'],
  },
  {
    level: 'Classes VI–VIII',
    range: 'Widening the frame',
    text: 'More subjects, laboratory habits and the first serious taste of olympiad-level thinking in science and mathematics.',
    focus: ['Sciences', 'Mathematics', 'Laboratory habits', 'Olympiad exposure'],
  },
  {
    level: 'Classes IX–X',
    range: 'The board years',
    text: 'Focused revision, board preparation and guidance for what comes after Class X — including the school’s IIT preparation programme.',
    focus: ['Board preparation', 'Revision', 'Problem solving', 'Post-Class X guidance'],
  },
]

const programmes = [
  {
    icon: Trophy,
    title: 'Olympiad preparation',
    tag: 'NSEJS · RMO',
    text: 'Students are prepared for national-level science and mathematics olympiads. In 2024, KGR students earned state-topper recognition in NSEJS and RMO, with K. Thapaswi selected at the national level in RMO.',
  },
  {
    icon: GraduationCap,
    title: 'IIT preparation programme',
    tag: 'Senior students',
    text: 'The school runs an IIT preparation programme alongside the regular curriculum, for students aiming at engineering entrance after Class X.',
  },
  {
    icon: Cpu,
    title: 'AI & practical learning',
    tag: 'Projects · Laboratories',
    text: 'Artificial intelligence projects, computer practice and hands-on laboratory work give students something real to build, test and explain.',
  },
  {
    icon: BookOpen,
    title: 'Library & reading',
    tag: 'Reading habit',
    text: 'A spacious library supports reading across subjects — and the kind of independent learning that lasts beyond a syllabus.',
  },
]

export function Academics() {
  usePageMeta(
    'Academics — KGR High School (CBSE), Jagtial',
    'CBSE academics at KGR High School, Jagtial — pre-primary to Class X, olympiad preparation in NSEJS and RMO, IIT preparation, AI and practical learning.',
  )

  return (
    <>
      <PageHero
        kicker="Academics"
        index="02"
        title={
          <>
            A foundation.
            <br />
            Then an{' '}
            <span className="serif-accent text-gradient-gold">edge.</span>
          </>
        }
        intro="CBSE learning from the first years to the board classes — with strong foundations, laboratory habits, olympiad pathways and preparation that looks beyond the next test."
        photo={classroomPhoto}
        meta={[
          { label: 'Curriculum', value: 'CBSE, New Delhi' },
          { label: 'Stages', value: 'Pre-primary to Class X' },
          { label: 'Olympiads', value: 'NSEJS and RMO' },
          { label: 'Senior programme', value: 'IIT preparation' },
        ]}
      />

      <section className="section-pad relative overflow-hidden bg-paper">
        <div
          className="pointer-events-none absolute inset-0 grid-lines-dark opacity-60"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <SectionHeading
            kicker="The academic spine"
            title={
              <>
                Four stages, one{' '}
                <span className="serif-accent text-blue">direction.</span>
              </>
            }
            intro="The CBSE curriculum gives the school a national framework. Within it, each stage has its own work to do."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {stages.map((stage, index) => (
              <Reveal key={stage.level} delay={index * 0.05}>
                <article className="group h-full rounded-3xl border border-ink/10 bg-paper p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-blue/35 hover:shadow-card md:p-8">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                        {stage.level}
                      </p>
                      <h3 className="mt-2 text-[1.7rem] leading-tight tracking-[-0.04em] md:text-[2rem]">
                        {stage.range}
                      </h3>
                    </div>
                    <span className="font-display text-[2.6rem] italic leading-none text-ink/15">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 max-w-lg text-[13px] leading-[1.85] text-body">
                    {stage.text}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {stage.focus.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 bg-chalk px-3 py-1.5 text-[10px] font-semibold text-ink/65"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-[10.5px] leading-relaxed text-body/60">
              Curriculum and subject details follow CBSE. Specific subject
              offerings, programme eligibility and internal arrangements should
              be confirmed with the school office.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 grid-lines opacity-35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x section-pad relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Signature programmes"
              tone="light"
              title={
                <>
                  Beyond the{' '}
                  <span className="serif-accent text-gradient-gold">
                    syllabus.
                  </span>
                </>
              }
              intro="The parts of academic life that ask a little more — more time, more thought, more attempts."
            />
            <Reveal delay={0.1}>
              <Button to="/achievements" variant="ghost-light" arrow>
                See 2024 results
              </Button>
            </Reveal>
          </div>

          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {programmes.map((programme, index) => {
              const Icon = programme.icon
              return (
                <StaggerItem key={programme.title}>
                  <article className="h-full rounded-3xl border border-white/12 bg-white/[0.035] p-6 transition-colors hover:border-gold/35 md:p-7">
                    <div className="flex items-start justify-between gap-5">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/12 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-paper/45">
                        {programme.tag}
                      </span>
                    </div>
                    <h3 className="mt-8 text-[1.45rem] leading-tight tracking-[-0.035em]">
                      {programme.title}
                    </h3>
                    <p className="mt-3 text-[12.5px] leading-[1.85] text-sky/55">
                      {programme.text}
                    </p>
                    <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.18em] text-paper/25">
                      Programme 0{index + 1}
                    </p>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>

          <Reveal delay={0.1}>
            <p className="mt-8 text-[10px] leading-relaxed text-paper/30">
              Programme details, eligibility and schedules are set by the
              school. Please speak to the office for the current position.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-chalk">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-ink/10">
                <img
                  src={sciencePhoto.src}
                  alt={sciencePhoto.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-ink/55 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                  A closer look at science
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow text-blue">How learning is supported</p>
            <h2 className="mt-5 text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.01] tracking-[-0.045em]">
              Learning that leaves the{' '}
              <span className="serif-accent text-blue">page.</span>
            </h2>
            <p className="mt-5 text-[14px] leading-[1.9] text-body">
              Textbooks matter. So does what a child can do with them. KGR’s
              academic day is designed around practice, projects and the habit
              of asking a second question.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  title: 'Practice over performance',
                  text: 'Regular work, revision and feedback matter more than a single exam result. The aim is confidence built on evidence.',
                },
                {
                  title: 'Projects that leave the page',
                  text: 'AI projects, laboratory experiments and computer work give students something concrete to build, test and present.',
                },
                {
                  title: 'A library in the middle',
                  text: 'A spacious library gives reading a place in the school day — for subjects, for curiosity and for pleasure.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-[14px] font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.8] text-body">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/resources" variant="primary" arrow>
                Homework &amp; resources
              </Button>
              <Button to="/admissions" variant="outline">
                Admissions
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper py-10">
        <div className="container-x flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue/10 text-blue">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-ink">
                Laboratory and computer facilities
              </p>
              <p className="mt-1 max-w-xl text-[11.5px] leading-relaxed text-body">
                The campus includes a computer laboratory and practical learning
                spaces. See the facilities page for photographs and details.
              </p>
            </div>
          </div>
          <Button to="/facilities" variant="outline" size="sm" arrow>
            Facilities
          </Button>
        </div>
      </section>

      <CTASection
        kicker="Next step"
        title="Questions about a class or programme?"
        intro="Speak to the school office. They can explain the current curriculum, programmes and admission process for your child’s class."
      />
    </>
  )
}
