import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { classOptions, school, whatsappUrl } from '@/data/school'
import { cn } from '@/lib/utils'

const fieldClass =
  'h-12 w-full rounded-xl border border-ink/15 bg-paper px-4 text-[13.5px] text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15'

const labelClass =
  'mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-body/70'

export function EnquiryForm({ className }: { className?: string }) {
  const [sentMessage, setSentMessage] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const parent = String(data.get('parent') ?? '').trim()
    const student = String(data.get('student') ?? '').trim()
    const grade = String(data.get('grade') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const note = String(data.get('note') ?? '').trim()

    const lines = [
      'Admission enquiry — KGR High School',
      `Parent / guardian: ${parent}`,
      `Student: ${student}`,
      `Class sought: ${grade}`,
      `Contact number: ${phone}`,
    ]
    if (note) lines.push(`Message: ${note}`)
    lines.push('', 'I understand this is an enquiry only and does not confirm a seat.')

    const message = lines.join('\n')
    setSentMessage(message)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className={cn(
        'rounded-4xl border border-ink/10 bg-paper p-6 shadow-card md:p-9',
        className,
      )}
    >
      <p className="eyebrow text-blue">Admission enquiry</p>
      <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.04em]">
        Tell us a little about your child.
      </h2>
      <p className="mt-3 text-[13px] leading-[1.8] text-body">
        This opens WhatsApp with your message ready to send to the school
        office. You can review it before sending. Nothing is stored on this
        website.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="parent" className={labelClass}>
            Parent / guardian name <span aria-hidden="true">*</span>
          </label>
          <input
            id="parent"
            name="parent"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="student" className={labelClass}>
            Student’s name <span aria-hidden="true">*</span>
          </label>
          <input
            id="student"
            name="student"
            required
            placeholder="Child’s full name"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="grade" className={labelClass}>
            Class sought <span aria-hidden="true">*</span>
          </label>
          <select
            id="grade"
            name="grade"
            required
            defaultValue=""
            className={cn(fieldClass, 'appearance-none')}
          >
            <option value="" disabled>
              Select a class
            </option>
            {classOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Contact number <span aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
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
          <label htmlFor="note" className={labelClass}>
            Anything we should know? <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id="note"
            name="note"
            rows={4}
            placeholder="A question about the school, a preferred visit time, or anything else."
            className="w-full resize-y rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[13.5px] leading-relaxed text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-chalk/70 p-4 text-[11.5px] leading-relaxed text-body">
            <input
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#0e5aa7]"
            />
            <span>
              I understand this is an admission <strong className="text-ink">enquiry only</strong>.
              It does not confirm a seat, admission or fee.
            </span>
          </label>
        </div>

        <div className="sm:col-span-2">
          <Button
            type="submit"
            variant="whatsapp"
            size="lg"
            className="w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send enquiry on WhatsApp
          </Button>
          <p className="mt-3 text-[10.5px] leading-relaxed text-body/55">
            WhatsApp: {school.whatsapp.display} · Prefer to call?{' '}
            <a
              href={`tel:${school.phones[0].tel}`}
              className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-ink/20 underline-offset-2 hover:decoration-ink"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {school.phones[0].display}
            </a>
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
          <div>
            <p className="text-[12.5px] font-bold text-ink">
              WhatsApp should now be open with your enquiry.
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-body">
              If it did not open,{' '}
              <a
                href={whatsappUrl(sentMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underlined underline-offset-2"
              >
                open the message again
              </a>
              . Send it in WhatsApp to reach the school office.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
