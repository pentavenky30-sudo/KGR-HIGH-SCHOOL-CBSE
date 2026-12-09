import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Accordion } from '@/components/shared/Accordion'
import { Button } from '@/components/shared/Button'
import { ContactForm } from '@/components/shared/ContactForm'
import { PageHero } from '@/components/shared/PageHero'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { SocialIcon } from '@/components/shared/SocialIcon'
import { campusEntrance } from '@/data/media'
import { contactFaq, school, whatsappUrl } from '@/data/school'
import { usePageMeta } from '@/hooks/usePageMeta'

export function Contact() {
  usePageMeta(
    'Contact & Directions — KGR High School (CBSE), Jagtial',
    'Contact KGR High School, Mothe, Jagtial — phone numbers, WhatsApp, address, directions, visiting hours and a message form.',
  )

  return (
    <>
      <PageHero
        kicker="Contact"
        index="09"
        compact
        title={
          <>
            Come and see{' '}
            <span className="serif-accent text-gradient-gold">for yourself.</span>
          </>
        }
        intro="Call, message or visit. The school office is the right place for admission questions, fee information, visits and anything this website cannot answer."
        photo={campusEntrance}
        meta={[
          { label: 'Office', value: school.phones[0].display },
          { label: 'Alternative', value: school.phones[1].display },
          { label: 'WhatsApp', value: school.whatsapp.display },
          { label: 'Campus', value: 'Mothe, Jagtial' },
        ]}
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <div className="flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-blue/[0.07] text-blue">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                  Call the office
                </p>
                <div className="mt-3 space-y-1.5">
                  {school.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="block text-[15px] font-bold tracking-[-0.02em] text-ink transition-colors hover:text-blue"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
                <p className="mt-auto pt-5 text-[10.5px] leading-relaxed text-body/60">
                  If one number is busy, try the other.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="flex h-full flex-col rounded-3xl border border-ink/10 bg-ink p-6 text-paper">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-gold">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                  WhatsApp
                </p>
                <p className="mt-3 text-[15px] font-bold tracking-[-0.02em]">
                  {school.whatsapp.display}
                </p>
                <Button
                  href={whatsappUrl(
                    'Hello KGR High School, I would like to ask a question.',
                  )}
                  variant="gold"
                  size="sm"
                  className="mt-auto w-full"
                >
                  Start a chat
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-ink/10 bg-chalk p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-paper text-blue">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                  Visit the campus
                </p>
                <p className="mt-3 text-[12px] font-semibold leading-[1.75] text-ink">
                  {school.addressLines.join(', ')}
                </p>
                <a
                  href={school.mapDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                  Follow the school
                </p>
                <div className="mt-4 space-y-2.5">
                  {school.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-[12px] font-semibold text-body transition-colors hover:text-ink"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/10 text-ink/60 transition-colors group-hover:border-ink/30">
                        <SocialIcon name={social.label} className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex-1">{social.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-ink/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
                <p className="mt-auto pt-5 text-[10px] leading-relaxed text-body/50">
                  Public school accounts may change. The office remains the
                  official contact.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-ink/10 bg-chalk">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="h-full min-h-[22rem] overflow-hidden rounded-3xl border border-ink/10 bg-mist">
                <iframe
                  title="Map showing the location of KGR High School, Mothe, Jagtial"
                  src={school.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[22rem] w-full border-0"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">Finding us</p>
            <h2 className="mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.045em]">
              On Gollapally Road,
              <br />
              opposite the{' '}
              <span className="serif-accent text-blue">petrol bunk.</span>
            </h2>
            <p className="mt-5 text-[13px] leading-[1.85] text-body">
              {school.addressLines.join(', ')}. The map shows the school
              location; use the directions link for turn-by-turn navigation.
            </p>

            <div className="mt-7 rounded-3xl border border-ink/10 bg-paper p-5">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-blue" aria-hidden="true" />
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                  Visiting hours — two listings
                </p>
              </div>
              <div className="mt-4 space-y-3">
                {school.visitingHours.map((hours, index) => (
                  <div
                    key={hours.range}
                    className="flex items-start gap-3 border-b border-ink/10 pb-3 last:border-0 last:pb-0"
                  >
                    <span className="mt-0.5 text-[9px] font-bold tracking-[0.16em] text-body/35">
                      {index === 0 ? 'A' : 'B'}
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-ink">
                        {hours.range}
                      </p>
                      <p className="mt-0.5 text-[9.5px] leading-relaxed text-body/45">
                        {hours.source}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-xl bg-gold/15 p-3 text-[10px] leading-relaxed text-body">
                {school.visitingHoursNote}
              </p>
            </div>

            <Button
              href={school.mapDirections}
              variant="primary"
              arrow
              className="mt-5"
            >
              Open directions
            </Button>
          </div>
        </div>
      </section>

      <section id="message" className="scroll-mt-24 section-pad bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Common questions"
              title={
                <>
                  A few answers,{' '}
                  <span className="serif-accent text-blue">first.</span>
                </>
              }
              intro="For anything time-sensitive, call the office. These notes are here to save you a step."
            />
            <Accordion items={contactFaq} defaultOpen={0} className="mt-7" />

            <div className="mt-7 rounded-2xl border border-ink/10 bg-chalk p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue">
                Admission questions?
              </p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-body">
                The admissions page explains the enquiry process and what this
                website can — and cannot — confirm.
              </p>
              <Button to="/admissions" variant="outline" size="sm" className="mt-4" arrow>
                Admissions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
