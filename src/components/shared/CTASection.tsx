import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { Reveal } from '@/components/shared/Reveal'
import { school, whatsappUrl } from '@/data/school'

export function CTASection({
  title,
  intro,
  kicker = 'Visit KGR',
}: {
  title?: string
  intro?: string
  kicker?: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div
        className="pointer-events-none absolute inset-0 grid-lines opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-gold">{kicker}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,5rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
                {title ?? (
                  <>
                    The best way to know a school
                    <br className="hidden md:block" /> is to{' '}
                    <span className="serif-accent text-gradient-gold">see it.</span>
                  </>
                )}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-[14.5px] leading-[1.9] text-sky/65 md:text-[15.5px]">
                {intro ??
                  'Walk the campus, meet the teachers and ask the questions that matter to your family. Visits are arranged through the school office.'}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/admissions#enquiry" variant="gold" arrow>
                  Start an admission enquiry
                </Button>
                <Button
                  href={whatsappUrl(
                    'Hello KGR High School, I would like to arrange a visit to the school.',
                  )}
                  variant="ghost-light"
                  size="md"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp the office
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-5 text-[10.5px] leading-relaxed text-paper/35">
                An enquiry does not confirm a seat. Visiting hours are listed in
                two versions on the official website — call ahead to confirm.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md md:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                  The school office
                </p>
                <address className="mt-5 not-italic">
                  <p className="flex items-start gap-3 text-[13px] leading-[1.8] text-paper/70">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{school.addressShort}</span>
                  </p>
                  <div className="mt-4 space-y-2">
                    {school.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="flex items-center gap-3 text-[13px] text-paper/70 transition-colors hover:text-gold"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        {phone.display}
                        <span className="text-[9px] uppercase tracking-[0.16em] text-paper/30">
                          {phone.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </address>
                <a
                  href={school.mapDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gold transition-opacity hover:opacity-75"
                >
                  Get directions ↗
                </a>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-paper/30">
                    Visiting hours — to confirm
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-paper/55">
                    Mon – Sat, 9:00 AM – 4:00 PM
                    <br />
                    Mon – Sat, 9:00 AM – 5:30 PM
                  </p>
                  <p className="mt-2 text-[10px] leading-relaxed text-paper/30">
                    Both timings appear on the school website. Please call before
                    travelling.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
