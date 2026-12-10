import {
  BookOpen,
  ClipboardCheck,
  Cpu,
  FlaskConical,
  GraduationCap,
  Info,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { Reveal, Stagger, StaggerItem } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { classroomPhoto, sciencePhoto } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

const stages = [
  {
    level: 'Pre-primary (UKG)',
    range: 'The first steps',
    text: 'A gentle, structured beginning: phonics, early languages, number sense, environmental awareness, rhymes, and classroom confidence.',
    focus: ['English & Phonics', 'Numbers', 'Rhymes & EVS', 'Motor Play'],
  },
  {
    level: 'Classes I–V',
    range: 'Foundations',
    text: 'The core habits of school — reading, writing, mathematics, EVS/Science, and bilingual language fluency — with attention to each child’s pace.',
    focus: ['English', 'Mathematics', 'EVS / Science', 'Languages & IT'],
  },
  {
    level: 'Classes VI–VIII',
    range: 'Widening the frame',
    text: 'Expanded CBSE subjects, laboratory habits, third language study, and the first serious taste of olympiad-level thinking in science and mathematics.',
    focus: ['Sciences & Social', '3-Language Formula', 'Labs', 'Olympiad exposure'],
  },
  {
    level: 'Classes IX–X',
    range: 'The board years',
    text: 'Focused revision, CBSE Secondary Board preparation, and guidance for what comes after Class X — including the school’s IIT preparation programme.',
    focus: ['CBSE Board Prep', 'Languages & IT', 'Practicals', 'IIT Foundation'],
  },
]

const subjectMatrix = [
  {
    classes: 'UKG (Pre-primary)',
    core: 'English Readiness, Number Work, Environmental Awareness (EVS), Story & Rhymes',
    firstLang: 'English',
    secondLang: 'Telugu / Hindi (Introductory)',
    thirdLang: '—',
    optional: 'Drawing, Moral Values, Activity & Play',
  },
  {
    classes: 'Classes I – II',
    core: 'Mathematics, Environmental Studies (EVS), General Knowledge',
    firstLang: 'English',
    secondLang: 'Telugu / Hindi',
    thirdLang: 'Hindi / Telugu (Introductory)',
    optional: 'Computer Basics, Art & Craft, Value Education',
  },
  {
    classes: 'Classes III – V',
    core: 'Mathematics, Science / EVS, Social Studies, Computer Education',
    firstLang: 'English',
    secondLang: 'Telugu / Hindi',
    thirdLang: 'Hindi / Telugu',
    optional: 'General Knowledge, Art, Yoga & Games',
  },
  {
    classes: 'Classes VI – VIII',
    core: 'Mathematics, Science (Physics, Chemistry, Biology), Social Science (History, Geography, Civics)',
    firstLang: 'English',
    secondLang: 'Telugu / Hindi',
    thirdLang: 'Hindi / Telugu / Sanskrit (as offered)',
    optional: 'Computer Science / AI Basics, Olympiad Foundation',
  },
  {
    classes: 'Classes IX – X (CBSE)',
    core: 'Mathematics, Science (Physics, Chemistry, Biology), Social Science (History, Pol. Science, Geography, Economics)',
    firstLang: 'English (Language & Literature)',
    secondLang: 'Telugu / Hindi / Sanskrit (per CBSE selection)',
    thirdLang: '— (2-Language CBSE Secondary Track)',
    optional: 'Information Technology / Computer Applications, IIT & Olympiad Track',
  },
] as const

const scholasticStructure = [
  {
    area: 'Periodic & Formative Assessments',
    detail:
      'Regular class tests, oral checks, quizzes, and concept worksheets conducted across terms to catch learning gaps early.',
  },
  {
    area: 'Subject Enrichment & Notebooks',
    detail:
      'Practical lab records, reading/listening/speaking tasks in languages, map & project work, and neat notebook maintenance.',
  },
  {
    area: 'Term / Summative Examinations',
    detail:
      'Structured mid-term and annual examinations aligned with CBSE assessment blueprints from Primary through Class IX.',
  },
  {
    area: 'Class X CBSE Board & Grading',
    detail:
      'Internal assessment combined with CBSE Secondary Board Examination preparation, evaluated using CBSE’s standard grading framework.',
  },
] as const

const coScholasticStructure = [
  {
    area: 'Work Education & Technology',
    detail:
      'Practical computer literacy, AI project exploration, craft, and purposeful skill-building activities.',
  },
  {
    area: 'Art Education (Visual & Performing)',
    detail:
      'Drawing, painting, music (instruments & vocals), dance, and South Indian drama performances.',
  },
  {
    area: 'Health & Physical Education',
    detail:
      'Daily playground games (basketball, football, volleyball, kho-kho), yoga, karate, kickboxing, skating, and indoor games (carrom, chess).',
  },
  {
    area: 'Discipline, Life Skills & Values',
    detail:
      'Attendance, sincerity, teamwork, civic responsibility, and character development guided by the school motto: “The End Of Education Is Character”.',
  },
] as const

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
    tag: '3,500+ Digital Titles',
    text: 'A spacious library with over 3,500 titles in the digital library supports reading across subjects — and the kind of independent learning that lasts beyond a syllabus.',
  },
]

export function Academics() {
  usePageMeta(
    'Academics (UKG to Class X) — KGR High School (CBSE), Jagtial',
    'CBSE academics at KGR High School, Jagtial — academic subjects from UKG to Class X, first/second/third languages, optional subjects, scholastic and co-scholastic structure, NSEJS, RMO and IIT preparation.',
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
        intro="CBSE learning from UKG to Class X — structured across core subjects, three-language fluency, scholastic & co-scholastic evaluation, olympiad pathways, and IIT foundation."
        photo={classroomPhoto}
        meta={[
          { label: 'Curriculum', value: 'CBSE, New Delhi' },
          { label: 'Classes', value: 'UKG (Pre-primary) to Class X' },
          { label: 'Languages', value: '1st, 2nd & 3rd language tracks' },
          { label: 'Senior programme', value: 'NSEJS · RMO · IIT prep' },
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
            intro="The CBSE curriculum gives the school a national framework. Within it, each stage builds systematically toward the next."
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
        </div>
      </section>

      {/* SUBJECT MATRIX: UKG TO CLASS X */}
      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <SectionHeading
            kicker="UKG to Class X · CBSE"
            title={
              <>
                Academic subjects &amp;{' '}
                <span className="serif-accent text-blue">languages.</span>
              </>
            }
            intro="A class-by-class view of core subjects, First, Second, and Third Languages, and Optional / Skill offerings from UKG through Class X."
          />

          {/* Desktop & Tablet Table */}
          <div className="mt-10 hidden overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[46rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-ink/10 bg-ink text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                    <th className="px-5 py-4">Class / Stage</th>
                    <th className="px-5 py-4">Core Academic Subjects</th>
                    <th className="px-5 py-4">First Language</th>
                    <th className="px-5 py-4">Second Language</th>
                    <th className="px-5 py-4">Third Language</th>
                    <th className="px-5 py-4">Optional / Skill Areas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-[12.5px] leading-relaxed">
                  {subjectMatrix.map((row) => (
                    <tr key={row.classes} className="transition-colors hover:bg-chalk/45">
                      <td className="px-5 py-4 align-top font-bold text-ink whitespace-nowrap">
                        {row.classes}
                      </td>
                      <td className="px-5 py-4 align-top text-body">{row.core}</td>
                      <td className="px-5 py-4 align-top font-semibold text-ink">
                        {row.firstLang}
                      </td>
                      <td className="px-5 py-4 align-top text-body">{row.secondLang}</td>
                      <td className="px-5 py-4 align-top text-body">{row.thirdLang}</td>
                      <td className="px-5 py-4 align-top text-body">{row.optional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card Layout (100% readable on phones without horizontal scrolling) */}
          <div className="mt-8 grid gap-4 md:hidden">
            {subjectMatrix.map((row) => (
              <article
                key={row.classes}
                className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-sm"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue">
                  {row.classes}
                </p>
                <dl className="mt-3 space-y-2.5 text-[12.5px]">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-body/60">
                      Core Subjects
                    </dt>
                    <dd className="mt-0.5 text-ink">{row.core}</dd>
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-ink/10 pt-2.5">
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-body/60">
                        1st Language
                      </dt>
                      <dd className="mt-0.5 font-semibold text-ink">{row.firstLang}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-body/60">
                        2nd Language
                      </dt>
                      <dd className="mt-0.5 text-body">{row.secondLang}</dd>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-ink/10 pt-2.5">
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-body/60">
                        3rd Language
                      </dt>
                      <dd className="mt-0.5 text-body">{row.thirdLang}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-body/60">
                        Optional / Skill
                      </dt>
                      <dd className="mt-0.5 text-body">{row.optional}</dd>
                    </div>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          {/* SCHOLASTIC & CO-SCHOLASTIC STRUCTURE */}
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-ink/10 bg-paper p-6 shadow-card md:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-blue/[0.08] text-blue">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                      CBSE Assessment
                    </p>
                    <h3 className="text-[1.35rem] leading-tight tracking-[-0.03em]">
                      Scholastic Structure
                    </h3>
                  </div>
                </div>

                <div className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
                  {scholasticStructure.map((item, idx) => (
                    <div key={item.area} className="py-4 first:pt-4 last:pb-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[10px] font-bold tracking-[0.18em] text-blue/60">
                          0{idx + 1}
                        </span>
                        <h4 className="text-[13.5px] font-bold text-ink">
                          {item.area}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-6 text-[12.5px] leading-[1.75] text-body">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-3xl border border-ink/10 bg-paper p-6 shadow-card md:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/25 text-ink">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                      Holistic Growth
                    </p>
                    <h3 className="text-[1.35rem] leading-tight tracking-[-0.03em]">
                      Co-Scholastic Structure
                    </h3>
                  </div>
                </div>

                <div className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
                  {coScholasticStructure.map((item, idx) => (
                    <div key={item.area} className="py-4 first:pt-4 last:pb-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[10px] font-bold tracking-[0.18em] text-blue/60">
                          0{idx + 1}
                        </span>
                        <h4 className="text-[13.5px] font-bold text-ink">
                          {item.area}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-6 text-[12.5px] leading-[1.75] text-body">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/10 bg-paper p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
              <p className="text-[11px] leading-relaxed text-body">
                The tables above follow CBSE’s curriculum framework from UKG to
                Class X. Because the school’s scanned academic, scholastic, and
                co-scholastic reference charts were not attached in this update,
                please confirm exact class-wise second/third language choices and
                CBSE subject codes with the school office.
              </p>
            </div>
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
                <PhotoImage
                  photo={sciencePhoto}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-ink/55 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                  Hands-on science at KGR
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
                  text: 'AI projects, composite science experiments and computer work give students something concrete to build, test and present.',
                },
                {
                  title: 'A digital & print library in the middle',
                  text: 'More than 3,500 digital titles give reading a steady place in the school day — for subjects, for curiosity and for pleasure.',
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
                The campus includes a broadband computer lab, composite science
                lab, and 3,500+ title digital library. See Facilities for details.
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
        intro="Speak to the school office. They can explain the current curriculum, language choices, and admission process for your child’s class."
      />
    </>
  )
}
