import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { whatsappUrl } from '@/data/school'

const fieldClass =
  'h-12 w-full rounded-xl border border-ink/15 bg-paper px-4 text-[16px] text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15 sm:text-[13.5px]'

const labelClass =
  'mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-body/70'

const subjects = [
  'General question',
  'Admissions',
  'Academics',
  'Homework & resources',
  'Fees & office matters',
  'Visiting the campus',
] as const

export function ContactForm() {
  const [sentMessage, setSentMessage] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const messageText = String(data.get('message') ?? '').trim()

    const message = [
      'Website enquiry — KGR High School',
      `Name: ${name}`,
      `Contact number: ${phone}`,
      `Subject: ${subject}`,
      '',
      messageText,
    ].join('\n')

    setSentMessage(message)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="rounded-4xl border border-ink/10 bg-paper p-6 shadow-card md:p-9">
      <p className="eyebrow text-blue">Write to the office</p>
      <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.04em]">
        How can we help?
      </h2>
      <p className="mt-3 text-[13px] leading-[1.8] text-body">
        Send a message to the school office on WhatsApp. This is not a booking
        system and nothing is saved on this website.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Full name"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            Contact number <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className={labelClass}>
            Subject
          </label>
          <select
            id="contact-subject"
            name="subject"
            defaultValue={subjects[0]}
            className={`${fieldClass} select-chevron appearance-none`}
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelClass}>
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Write your question here."
            className="w-full resize-y rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[16px] leading-relaxed text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15 sm:text-[13.5px]"
          />
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Open WhatsApp with message
          </Button>
          <p className="mt-3 text-[10.5px] leading-relaxed text-body/55">
            You will be able to review the message in WhatsApp before sending.
          </p>
        </div>
      </form>

      {sentMessage && (
        <div
          aria-live="polite"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-[#1c9b57]/25 bg-[#1c9b57]/[0.07] p-4"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#157a44]"
            aria-hidden="true"
          />
          <p className="text-[11.5px] leading-relaxed text-body">
            <span className="font-bold text-ink">WhatsApp should now be open.</span>{' '}
            If it did not open,{' '}
            <a
              href={whatsappUrl(sentMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline underline-offset-2"
            >
              open your message again
            </a>
            .
          </p>
        </div>
      )}
    </div>
  )
}
