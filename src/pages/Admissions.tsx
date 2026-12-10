import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { Accordion } from '@/components/shared/Accordion'
import { Button } from '@/components/shared/Button'
import { EnquiryForm } from '@/components/shared/EnquiryForm'
import { PageHero } from '@/components/shared/PageHero'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { campusHero } from '@/data/media'
import {
  admissionsFaq,
  school,
  whatsappUrl,
} from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

const steps = [
  {
    title: 'Submit admission enquiry',
    text: 'Fill out the student, parent, and preference details below. Your browser prepares a structured summary for the school office — nothing is stored on a website server.',
  },
  {
    title: 'Speak with the office',
    text: 'The school office explains seat availability for the requested class, Day Scholar or Hostel arrangements, and the current verified fee structure.',
  },
  {
    title: 'Visit the campus',
    text: 'Arrange a campus visit on Gollapally Road, Mothe. Please call before travelling because the school site lists two closing times.',
  },
  {
    title: 'Complete admission at school',
    text: 'Document verification, fee payment, and formal enrollment take place directly at the school office. Nothing on this website reserves a seat.',
  },
]

export function Admissions() {
  usePageMeta(
    'Admissions Enquiry — KGR High School (CBSE), Jagtial',
    'Submit an admission enquiry for KGR High School (CBSE), Mothe, Jagtial — student details, parent details, Day Scholar or Hostel preference. Enquiry only, not confirmed admission.',
  )

  return (
    <>
      <PageHero
        kicker="Admissions"
        index="03"
        title={
          <>
            Begin with a{' '}
            <span className="serif-accent text-gradient-gold">
              conversation.
            </span>
          </>
        }
        intro="Admission at KGR begins with an honest enquiry, a talk with the school office, and a visit to the campus — never an automated seat checkout."
        photo={campusHero}
        meta={[
          { label: 'Entry', value: 'Pre-primary (UKG) to Class X' },
          { label: 'Options', value: 'Day Scholar · Hostel' },
          { label: 'Enquiries', value: 'WhatsApp or office phone' },
          { label: 'Fees', value: 'Verified directly by school office' },
        ]}
      />

      <section className="border-b border-ink/10 bg-gold">
        <div className="container-x flex items-start gap-3 py-4">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-ink"
            aria-hidden="true"
          />
          <p className="text-[11.5px] font-semibold leading-relaxed text-ink/85">
            <strong>Important:</strong> This page is an{' '}
            <strong>admission enquiry only</strong>, not a confirmed admission or
            online application portal. No data is saved on a backend server, and
            seat availability is confirmed solely by the KGR High School office.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <SectionHeading
            kicker="The process"
            title={
              <>
                Four steps, no{' '}
                <span className="serif-accent text-blue">guesswork.</span>
              </>
            }
            intro="A transparent path from your family’s first enquiry to formal admission at the school office."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="relative flex h-full flex-col rounded-3xl border border-ink/10 bg-chalk/60 p-6">
                  <span className="font-display text-[2.4rem] italic leading-none text-blue/35">
                    0{index + 1}
                  </span>
                  <h3 className="mt-8 text-[1.15rem] leading-snug tracking-[-0.025em]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[12px] leading-[1.8] text-body">
                    {step.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        className="scroll-mt-24 border-y border-ink/10 bg-mist section-pad"
      >
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>

          <div className="space-y-4 lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <div className="rounded-3xl border border-ink/10 bg-paper p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
                  Talk to the office
                </p>
                <div className="mt-4 space-y-2.5">
                  {school.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex items-center gap-3 text-[13px] font-semibold text-ink transition-colors hover:text-blue"
                    >
                      <Phone className="h-4 w-4 text-blue" aria-hidden="true" />
                      {phone.display}
                      <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-body/45">
                        {phone.label}
                      </span>
                    </a>
                  ))}
                </div>
                <Button
                  href={whatsappUrl(
                    'Hello KGR High School, I would like to ask about admission.',
                  )}
                  variant="whatsapp"
                  size="sm"
                  className="mt-5 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp {school.whatsapp.display}
                </Button>
                <div className="mt-5 flex items-start gap-2.5 border-t border-ink/10 pt-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  <p className="text-[11.5px] leading-relaxed text-body">
                    {school.addressShort}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="rounded-3xl border border-ink/10 bg-paper p-6">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-blue" aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
                    How your enquiry is sent
                  </p>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-body">
                  We protect student and parent information by keeping{' '}
                  <strong className="text-ink">zero server storage</strong>. Your
                  answers stay in your browser, generate a clean WhatsApp message
                  that you inspect before sending, and are never uploaded to any
                  third-party database.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-ink/10 bg-paper p-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue" aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue">
                    Visiting hours — to confirm
                  </p>
                </div>
                <ul className="mt-4 space-y-2 text-[12px] leading-relaxed text-body">
                  {school.visitingHours.map((hours) => (
                    <li key={hours.range} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {hours.range}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-xl bg-gold/15 p-3 text-[10.5px] leading-relaxed text-body">
                  {school.visitingHoursNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-3xl border border-ink/10 bg-ink p-6 text-paper">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  Please note
                </p>
                <ul className="mt-4 space-y-3">
                  {[
                    'No seat is booked by this enquiry form.',
                    'Current fee details are confirmed directly by the school office.',
                    'Day Scholar and Hostel availability are verified at admission.',
                    'Formal admission & document checks happen in person at school.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span className="text-[11.5px] leading-relaxed text-paper/70">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              kicker="Questions"
              title={
                <>
                  Before you{' '}
                  <span className="serif-accent text-blue">write.</span>
                </>
              }
              intro="Straight answers to the questions families ask first. If something is not here, call the office."
            />
            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-ink/10 bg-chalk p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
                  What to ask the office
                </p>
                <ul className="mt-3 space-y-2 text-[11.5px] leading-relaxed text-body">
                  <li>Current seat availability for your child’s class.</li>
                  <li>Current verified fee structure &amp; payment schedule.</li>
                  <li>School uniform, bus route, or hostel details.</li>
                  <li>Required documents and campus visit timing.</li>
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={admissionsFaq} />
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/fees" variant="primary" arrow>
                Fees &amp; uniform info
              </Button>
              <Button to="/contact" variant="outline">
                Contact &amp; directions
              </Button>
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink"
              >
                Exams &amp; homework links
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
