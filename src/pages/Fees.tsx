import { useState } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Phone,
  Shirt,
  Wallet,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { CTASection } from '@/components/shared/CTASection'
import { PageHero } from '@/components/shared/PageHero'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { campusEntrance, classroomPhoto, yogaPhoto } from '@/data/media'
import { classOptions, school, whatsappUrl } from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

const feeStages = [
  {
    stage: 'Pre-primary (Nursery, LKG, UKG)',
    scope: 'Foundational stage · CBSE',
    components: 'Admission / Registration, Tuition Fee',
    status: 'Verify current amount with school office',
  },
  {
    stage: 'Primary (Classes I – V)',
    scope: 'Preparatory stage · CBSE',
    components: 'Tuition Fee, Activity / Computer & Library',
    status: 'Verify current amount with school office',
  },
  {
    stage: 'Middle School (Classes VI – VIII)',
    scope: 'Middle stage · CBSE + Labs',
    components: 'Tuition Fee, Composite Science & Computer Labs',
    status: 'Verify current amount with school office',
  },
  {
    stage: 'High School (Classes IX – X)',
    scope: 'Secondary Board stage · CBSE',
    components: 'Tuition Fee, Lab & CBSE Examination / IIT Track',
    status: 'Verify current amount with school office',
  },
  {
    stage: 'Hostel & Transport (Optional)',
    scope: 'Day Scholar bus routes or Residential Hostel',
    components: 'Confirmed separately based on route / boarding option',
    status: 'Confirmed on request at office',
  },
] as const

const uniformObservations = [
  {
    label: 'Formal School Uniform',
    photo: classroomPhoto,
    summary:
      'Observed in official KGR classroom photographs: navy blue blazer bearing the KGR High School shield crest on the pocket, light blue collared shirt, and striped navy-and-red school tie.',
    note: 'Full trouser/skirt, footwear, belt, and summer/winter uniform details should be confirmed with the school office.',
  },
  {
    label: 'Activity & Yoga Uniform',
    photo: yogaPhoto,
    summary:
      'Observed in official KGR yoga & campus photographs: bright yellow and orange collared house/activity T-shirts featuring the school emblem on the chest, worn with black or white track bottoms.',
    note: 'House-day / PT-day schedule and sports kit requirements are shared by the school office upon admission.',
  },
] as const

export function Fees() {
  usePageMeta(
    'Fees Structure & Uniform — KGR High School (CBSE), Jagtial',
    'Fee structure transparency notice, official school fee portals, Day Scholar & Hostel fee enquiry, and verified school uniform observations for KGR High School (CBSE), Jagtial.',
  )

  const [selectedClass, setSelectedClass] = useState<string>(classOptions[3])
  const [selectedMode, setSelectedMode] = useState<'Day Scholar' | 'Hostel'>('Day Scholar')

  const feeEnquiryMsg = `Hello KGR High School, please share the verified current fee structure and uniform details for ${selectedClass} (${selectedMode}).`

  return (
    <>
      <PageHero
        kicker="Fees & Uniform"
        index="04"
        title={
          <>
            Clear figures,{' '}
            <span className="serif-accent text-gradient-gold">verified</span>{' '}
            at the source.
          </>
        }
        intro="We do not publish outdated or guessed fee numbers. Historical 2020–21 reference figures are never presented as current fees — get the verified current fee card directly from the school office."
        photo={campusEntrance}
        meta={[
          { label: 'Historical ref.', value: '2020–21 (not current)' },
          { label: 'Current fees', value: 'Confirm with school office' },
          { label: 'Modes', value: 'Day Scholar · Hostel' },
          { label: 'Portal', value: 'kgrps.com/fees' },
        ]}
      />

      <section className="border-b border-ink/10 bg-gold">
        <div className="container-x flex items-start gap-3 py-4">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-ink"
            aria-hidden="true"
          />
          <p className="text-[11.5px] font-semibold leading-relaxed text-ink/85">
            <strong>Historical Fee Notice:</strong> Any school reference sheet
            labelled <strong>2020–21</strong> reflects past academic years only
            and is <strong>not valid for current admissions</strong>. Because a
            verified current-year fee schedule has not yet been uploaded here, no
            unverified rupee figures are displayed.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Fee structure overview"
              title={
                <>
                  Stage-wise fee{' '}
                  <span className="serif-accent text-blue">breakdown.</span>
                </>
              }
              intro="Below are the fee categories applicable across UKG to Class X. Request the latest verified schedule directly from the office before making any payment decision."
            />

            {/* Desktop table */}
            <div className="mt-8 hidden overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-ink/10 bg-chalk/80 text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                    <th className="px-6 py-4">Stage / Category</th>
                    <th className="px-6 py-4">Typical Components</th>
                    <th className="px-6 py-4">Current Amount Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-[13px]">
                  {feeStages.map((row) => (
                    <tr key={row.stage} className="transition-colors hover:bg-chalk/40">
                      <td className="px-6 py-4 align-top">
                        <p className="font-bold text-ink">{row.stage}</p>
                        <p className="mt-0.5 text-[11px] text-body/70">{row.scope}</p>
                      </td>
                      <td className="px-6 py-4 align-top text-body">{row.components}</td>
                      <td className="px-6 py-4 align-top">
                        <span className="inline-flex rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[10.5px] font-bold text-ink">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <div className="mt-8 grid gap-3 md:hidden">
              {feeStages.map((row) => (
                <article
                  key={row.stage}
                  className="rounded-2xl border border-ink/10 bg-chalk/50 p-4"
                >
                  <p className="text-[14px] font-bold text-ink">{row.stage}</p>
                  <p className="mt-0.5 text-[11px] text-body/70">{row.scope}</p>
                  <p className="mt-3 text-[12px] text-body">
                    <strong className="text-ink">Components:</strong> {row.components}
                  </p>
                  <span className="mt-3 inline-flex rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[10px] font-bold text-ink">
                    {row.status}
                  </span>
                </article>
              ))}
            </div>

            <Reveal delay={0.08}>
              <div className="mt-6 rounded-3xl border border-ink/10 bg-chalk p-6">
                <div className="flex items-start gap-3">
                  <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
                  <div>
                    <h3 className="text-[14px] font-bold text-ink">
                      Why we request verified current fee details
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.8] text-body">
                      Fee structures change across academic sessions (including
                      2020–21 vs current years) and vary by class, Day Scholar vs
                      Hostel option, and transport distance. Publishing old figures
                      misleads families — so we connect you directly with the
                      school’s verified portals and office instead.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href="https://kgrps.com/fees"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-blue hover:text-blue"
                      >
                        Official kgrps.com/fees
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href="https://sheet-fetch-kgrstocks.replit.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-blue hover:text-blue"
                      >
                        Student Fee Portal
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <div className="rounded-4xl border border-ink/10 bg-ink p-6 text-paper shadow-card md:p-8">
                <p className="eyebrow text-gold">Request current fee card</p>
                <h3 className="mt-4 text-[1.6rem] leading-tight tracking-[-0.03em]">
                  Get verified fees for your child’s class.
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.8] text-sky/65">
                  Select the class and Day Scholar or Hostel option below to open
                  a ready-to-send WhatsApp request to the school office.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="fee-class"
                      className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-paper/65"
                    >
                      Class
                    </label>
                    <select
                      id="fee-class"
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="h-12 w-full rounded-xl border border-white/20 bg-white/[0.08] px-4 text-[15px] text-paper outline-none focus:border-gold"
                    >
                      {classOptions.map((c) => (
                        <option key={c} value={c} className="bg-ink text-paper">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-paper/65">
                      Boarding option
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Day Scholar', 'Hostel'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSelectedMode(mode)}
                          aria-pressed={selectedMode === mode}
                          className={
                            selectedMode === mode
                              ? 'min-h-11 rounded-xl border border-gold bg-gold px-3 py-2 text-[12px] font-bold text-ink'
                              : 'min-h-11 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-[12px] font-semibold text-paper/75 hover:border-white/35'
                          }
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  href={whatsappUrl(feeEnquiryMsg)}
                  variant="whatsapp"
                  size="lg"
                  className="mt-6 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Ask Current Fee on WhatsApp
                </Button>

                <div className="mt-5 border-t border-white/10 pt-4 text-[11.5px] text-paper/60">
                  Prefer calling?{' '}
                  <a
                    href={`tel:${school.phones[0].tel}`}
                    className="inline-flex items-center gap-1 font-bold text-gold hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {school.phones[0].display}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="School uniform"
              title={
                <>
                  School dress &amp;{' '}
                  <span className="serif-accent text-blue">identity.</span>
                </>
              }
              intro="No unverified uniform circular was supplied, so only uniform details directly visible in official KGR High School photographs are noted here."
            />
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-2 text-[11px] font-semibold text-body">
                <Shirt className="h-4 w-4 text-blue" aria-hidden="true" />
                Confirm exact seasonal dress code with office
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {uniformObservations.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card">
                  <div className="relative h-60 overflow-hidden bg-mist">
                    <PhotoImage
                      photo={item.photo}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/65 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
                      Verified from school photo
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[1.35rem] leading-tight tracking-[-0.03em]">
                      {item.label}
                    </h3>
                    <p className="mt-3 flex-1 text-[13px] leading-[1.8] text-body">
                      {item.summary}
                    </p>
                    <p className="mt-4 rounded-xl bg-gold/15 p-3 text-[11px] leading-relaxed text-ink/80">
                      {item.note}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/admissions#enquiry" variant="primary" arrow>
              Start admission enquiry
            </Button>
            <Button to="/contact" variant="outline">
              Contact school office
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        kicker="Transparent admissions"
        title="Ask the office directly."
        intro="Call, WhatsApp, or visit our Gollapally Road campus for verified current-year fee cards, transport routes, and uniform information."
      />
    </>
  )
}
