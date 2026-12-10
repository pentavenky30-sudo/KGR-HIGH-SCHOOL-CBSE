import { useState, type FormEvent } from 'react'
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Lock,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react'
import { Button } from '@/components/shared/Button'
import {
  academicYearOptions,
  classOptions,
  school,
  whatsappUrl,
} from '@/data/school'
import { cn } from '@/lib/utils'

const fieldClass =
  'h-12 w-full rounded-xl border border-ink/15 bg-paper px-4 text-[16px] text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15 sm:text-[13.5px]'

const errorFieldClass =
  'border-crimson/70 bg-crimson/[0.02] focus:border-crimson focus:ring-crimson/15'

const labelClass =
  'mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-body/75'

const TODAY_ISO = new Date().toISOString().split('T')[0]

type FormValues = {
  studentName: string
  dob: string
  age: string
  gender: string
  classSeeking: string
  previousSchool: string
  casteCategory: string
  fatherName: string
  fatherMobile: string
  fatherOccupation: string
  motherName: string
  motherMobile: string
  motherOccupation: string
  guardianEmail: string
  residentialAddress: string
  emergencyContact: string
  academicYear: string
  accommodation: 'Day Scholar' | 'Hostel' | ''
  previousAcademicDetails: string
  additionalQuestions: string
  consent: boolean
}

const initialValues: FormValues = {
  studentName: '',
  dob: '',
  age: '',
  gender: '',
  classSeeking: '',
  previousSchool: '',
  casteCategory: '',
  fatherName: '',
  fatherMobile: '',
  fatherOccupation: '',
  motherName: '',
  motherMobile: '',
  motherOccupation: '',
  guardianEmail: '',
  residentialAddress: '',
  emergencyContact: '',
  academicYear: academicYearOptions[0],
  accommodation: '',
  previousAcademicDetails: '',
  additionalQuestions: '',
  consent: false,
}

type FieldErrors = Partial<Record<keyof FormValues, string>>

function calculateAgeFromDob(dob: string): string {
  if (!dob) return ''
  const birth = new Date(`${dob}T00:00:00`)
  if (Number.isNaN(birth.getTime())) return ''
  const today = new Date()
  let years = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birth.getDate())
  ) {
    years -= 1
  }
  if (years < 1 || years > 25) return ''
  return String(years)
}

function isValidIndianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}
  const earlyClasses = new Set(['Pre-primary', 'Nursery', 'LKG', 'UKG'])

  if (!values.studentName.trim()) {
    errors.studentName = 'Please enter the student’s full name.'
  }
  if (!values.dob) {
    errors.dob = 'Please select the student’s date of birth.'
  }
  const numericAge = Number(values.age)
  if (!values.age.trim() || Number.isNaN(numericAge) || numericAge < 2 || numericAge > 19) {
    errors.age = 'Please enter a valid age (2–19 years).'
  }
  if (!values.gender) {
    errors.gender = 'Please select a gender option.'
  }
  if (!values.classSeeking) {
    errors.classSeeking = 'Please select the class seeking admission.'
  }
  if (!earlyClasses.has(values.classSeeking) && !values.previousSchool.trim()) {
    errors.previousSchool = 'Please enter the previous school (or “N/A” if first admission).'
  }

  if (!values.fatherName.trim()) {
    errors.fatherName = 'Please enter the father’s full name.'
  }
  if (!isValidIndianPhone(values.fatherMobile)) {
    errors.fatherMobile = 'Please enter a valid 10-digit mobile number.'
  }
  if (!values.fatherOccupation.trim()) {
    errors.fatherOccupation = 'Please enter the father’s occupation.'
  }

  if (!values.motherName.trim()) {
    errors.motherName = 'Please enter the mother’s full name.'
  }
  if (!isValidIndianPhone(values.motherMobile)) {
    errors.motherMobile = 'Please enter a valid 10-digit mobile number.'
  }
  if (!values.motherOccupation.trim()) {
    errors.motherOccupation = 'Please enter the mother’s occupation.'
  }

  if (!isValidEmail(values.guardianEmail)) {
    errors.guardianEmail = 'Please enter a valid email address.'
  }
  if (!values.residentialAddress.trim()) {
    errors.residentialAddress = 'Please enter the residential address.'
  }
  if (!isValidIndianPhone(values.emergencyContact)) {
    errors.emergencyContact = 'Please enter a valid emergency contact number.'
  }

  if (!values.academicYear) {
    errors.academicYear = 'Please select an academic year.'
  }
  if (!values.accommodation) {
    errors.accommodation = 'Please choose Day Scholar or Hostel.'
  }
  if (!values.consent) {
    errors.consent = 'Please confirm that you understand this is an enquiry only.'
  }

  return errors
}

function buildEnquiryMessage(values: FormValues): string {
  const lines = [
    '*ADMISSION ENQUIRY — KGR HIGH SCHOOL (CBSE)*',
    '',
    '*1. Student Details*',
    `• Full Name: ${values.studentName.trim()}`,
    `• Date of Birth: ${values.dob}`,
    `• Age: ${values.age.trim()} years`,
    `• Gender: ${values.gender}`,
    `• Class Seeking Admission: ${values.classSeeking}`,
    `• Previous School: ${values.previousSchool.trim() || 'N/A (First admission)'}`,
  ]

  if (values.casteCategory.trim()) {
    lines.push(`• Caste / Category: ${values.casteCategory.trim()}`)
  }

  lines.push(
    '',
    '*2. Father’s Details*',
    `• Full Name: ${values.fatherName.trim()}`,
    `• Mobile: ${values.fatherMobile.trim()}`,
    `• Occupation: ${values.fatherOccupation.trim()}`,
    '',
    '*3. Mother’s Details*',
    `• Full Name: ${values.motherName.trim()}`,
    `• Mobile: ${values.motherMobile.trim()}`,
    `• Occupation: ${values.motherOccupation.trim()}`,
    '',
    '*4. Parent / Guardian Contact*',
    `• Email: ${values.guardianEmail.trim()}`,
    `• Residential Address: ${values.residentialAddress.trim()}`,
    `• Emergency Contact: ${values.emergencyContact.trim()}`,
    '',
    '*5. Admission Preferences*',
    `• Academic Year: ${values.academicYear}`,
    `• Class Seeking Admission: ${values.classSeeking}`,
    `• Accommodation Preference: ${values.accommodation}`,
  )

  if (values.previousAcademicDetails.trim()) {
    lines.push(`• Previous Academic Details: ${values.previousAcademicDetails.trim()}`)
  }
  if (values.additionalQuestions.trim()) {
    lines.push(`• Additional Questions / Requirements: ${values.additionalQuestions.trim()}`)
  }

  lines.push(
    '',
    '_Note: Submitted as an admission enquiry via the website. I understand this does not confirm admission or reserve a seat._',
  )

  return lines.join('\n')
}

function SectionBadge({
  step,
  title,
  subtitle,
}: {
  step: string
  title: string
  subtitle: string
}) {
  return (
    <div className="sm:col-span-2 border-b border-ink/10 pb-3 pt-2 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-6 items-center rounded-full bg-ink px-2.5 text-[9.5px] font-bold tracking-[0.16em] text-gold">
            {step}
          </span>
          <h3 className="text-[1.05rem] font-bold tracking-[-0.02em] text-ink">
            {title}
          </h3>
        </div>
        <span className="text-[10.5px] text-body/65">{subtitle}</span>
      </div>
    </div>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-[11px] font-medium text-crimson" role="alert">
      {message}
    </p>
  )
}

export function EnquiryForm({ className }: { className?: string }) {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sentMessage, setSentMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'dob' && typeof value === 'string') {
        const computed = calculateAgeFromDob(value)
        if (computed) next.age = computed
      }
      return next
    })
    setErrors((prev) => {
      if (!prev[key]) return prev
      const copy = { ...prev }
      delete copy[key]
      return copy
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateForm(values)
    setErrors(validationErrors)

    const errorKeys = Object.keys(validationErrors) as (keyof FormValues)[]
    if (errorKeys.length > 0) {
      const firstId = `field-${errorKeys[0]}`
      const el = document.getElementById(firstId)
      el?.focus()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    const message = buildEnquiryMessage(values)
    setSentMessage(message)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  async function handleCopy() {
    if (!sentMessage) return
    try {
      await navigator.clipboard.writeText(sentMessage)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className={cn(
        'rounded-4xl border border-ink/10 bg-paper p-5 shadow-card sm:p-7 md:p-9',
        className,
      )}
    >
      <p className="eyebrow text-blue">Official Admission Enquiry</p>
      <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.04] tracking-[-0.04em]">
        Student &amp; family enquiry form.
      </h2>
      <p className="mt-3 text-[13px] leading-[1.8] text-body">
        Complete the sections below to prepare your admission enquiry. Because this
        website has no backend database, your child’s and parents’ personal
        details are <strong>never stored on any server</strong> — everything stays
        in your browser and is formatted directly into a WhatsApp message to the
        KGR High School office ({school.whatsapp.display}) for your review before
        sending.
      </p>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-blue/15 bg-sky/35 p-4 text-[11.5px] leading-relaxed text-ink/85">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
        <p>
          <strong>Privacy &amp; Enquiry Notice:</strong> Fields marked with{' '}
          <span className="font-bold text-crimson">*</span> are required. Submitting
          this form sends an enquiry only and does not confirm admission or reserve
          a seat.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
        {/* 1. STUDENT DETAILS */}
        <SectionBadge
          step="01"
          title="Student Details"
          subtitle="Applicant particulars"
        />

        <div className="sm:col-span-2">
          <label htmlFor="field-studentName" className={labelClass}>
            Student’s full name <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-studentName"
            name="studentName"
            type="text"
            required
            value={values.studentName}
            onChange={(e) => updateField('studentName', e.target.value)}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? 'err-studentName' : undefined}
            placeholder="As per birth certificate / previous school record"
            className={cn(fieldClass, errors.studentName && errorFieldClass)}
          />
          <FieldError id="err-studentName" message={errors.studentName} />
        </div>

        <div>
          <label htmlFor="field-dob" className={labelClass}>
            Date of birth <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-dob"
            name="dob"
            type="date"
            max={TODAY_ISO}
            required
            value={values.dob}
            onChange={(e) => updateField('dob', e.target.value)}
            aria-invalid={Boolean(errors.dob)}
            aria-describedby={errors.dob ? 'err-dob' : undefined}
            className={cn(fieldClass, errors.dob && errorFieldClass)}
          />
          <FieldError id="err-dob" message={errors.dob} />
        </div>

        <div>
          <label htmlFor="field-age" className={labelClass}>
            Age (in years) <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-age"
            name="age"
            type="number"
            inputMode="numeric"
            min={2}
            max={19}
            required
            value={values.age}
            onChange={(e) => updateField('age', e.target.value)}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? 'err-age' : undefined}
            placeholder="Auto-filled from date of birth"
            className={cn(fieldClass, errors.age && errorFieldClass)}
          />
          <FieldError id="err-age" message={errors.age} />
        </div>

        <div>
          <label htmlFor="field-gender" className={labelClass}>
            Gender <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <select
            id="field-gender"
            name="gender"
            required
            value={values.gender}
            onChange={(e) => updateField('gender', e.target.value)}
            aria-invalid={Boolean(errors.gender)}
            aria-describedby={errors.gender ? 'err-gender' : undefined}
            className={cn(
              fieldClass,
              'select-chevron appearance-none',
              errors.gender && errorFieldClass,
            )}
          >
            <option value="" disabled>
              Select gender
            </option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
          <FieldError id="err-gender" message={errors.gender} />
        </div>

        <div>
          <label htmlFor="field-classSeeking" className={labelClass}>
            Class seeking admission <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <select
            id="field-classSeeking"
            name="classSeeking"
            required
            value={values.classSeeking}
            onChange={(e) => updateField('classSeeking', e.target.value)}
            aria-invalid={Boolean(errors.classSeeking)}
            aria-describedby={errors.classSeeking ? 'err-classSeeking' : undefined}
            className={cn(
              fieldClass,
              'select-chevron appearance-none',
              errors.classSeeking && errorFieldClass,
            )}
          >
            <option value="" disabled>
              Select class (Pre-primary to Class X)
            </option>
            {classOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError id="err-classSeeking" message={errors.classSeeking} />
        </div>

        <div>
          <label htmlFor="field-previousSchool" className={labelClass}>
            Previous school{' '}
            {['Pre-primary', 'Nursery', 'LKG', 'UKG', ''].includes(values.classSeeking) ? (
              <span className="normal-case tracking-normal font-medium text-body/55">
                (if applicable)
              </span>
            ) : (
              <span className="text-crimson" aria-hidden="true">*</span>
            )}
          </label>
          <input
            id="field-previousSchool"
            name="previousSchool"
            type="text"
            value={values.previousSchool}
            onChange={(e) => updateField('previousSchool', e.target.value)}
            aria-invalid={Boolean(errors.previousSchool)}
            aria-describedby={errors.previousSchool ? 'err-previousSchool' : undefined}
            placeholder="School name, town (or N/A if first admission)"
            className={cn(fieldClass, errors.previousSchool && errorFieldClass)}
          />
          <FieldError id="err-previousSchool" message={errors.previousSchool} />
        </div>

        <div>
          <label htmlFor="field-casteCategory" className={labelClass}>
            Caste / category{' '}
            <span className="normal-case tracking-normal font-medium text-body/55">
              (optional — only if required)
            </span>
          </label>
          <input
            id="field-casteCategory"
            name="casteCategory"
            type="text"
            value={values.casteCategory}
            onChange={(e) => updateField('casteCategory', e.target.value)}
            placeholder="Optional (leave blank if not needed)"
            className={fieldClass}
          />
        </div>

        {/* 2. FATHER'S DETAILS */}
        <SectionBadge
          step="02"
          title="Father’s Details"
          subtitle="Contact & occupation"
        />

        <div className="sm:col-span-2">
          <label htmlFor="field-fatherName" className={labelClass}>
            Father’s full name <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-fatherName"
            name="fatherName"
            type="text"
            required
            value={values.fatherName}
            onChange={(e) => updateField('fatherName', e.target.value)}
            aria-invalid={Boolean(errors.fatherName)}
            aria-describedby={errors.fatherName ? 'err-fatherName' : undefined}
            placeholder="Father’s full name"
            className={cn(fieldClass, errors.fatherName && errorFieldClass)}
          />
          <FieldError id="err-fatherName" message={errors.fatherName} />
        </div>

        <div>
          <label htmlFor="field-fatherMobile" className={labelClass}>
            Father’s mobile number <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-fatherMobile"
            name="fatherMobile"
            type="tel"
            inputMode="tel"
            required
            value={values.fatherMobile}
            onChange={(e) => updateField('fatherMobile', e.target.value)}
            aria-invalid={Boolean(errors.fatherMobile)}
            aria-describedby={errors.fatherMobile ? 'err-fatherMobile' : undefined}
            placeholder="e.g. 98765 43210"
            className={cn(fieldClass, errors.fatherMobile && errorFieldClass)}
          />
          <FieldError id="err-fatherMobile" message={errors.fatherMobile} />
        </div>

        <div>
          <label htmlFor="field-fatherOccupation" className={labelClass}>
            Father’s occupation <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-fatherOccupation"
            name="fatherOccupation"
            type="text"
            required
            value={values.fatherOccupation}
            onChange={(e) => updateField('fatherOccupation', e.target.value)}
            aria-invalid={Boolean(errors.fatherOccupation)}
            aria-describedby={errors.fatherOccupation ? 'err-fatherOccupation' : undefined}
            placeholder="e.g. Farmer, Business, Teacher, Engineer"
            className={cn(fieldClass, errors.fatherOccupation && errorFieldClass)}
          />
          <FieldError id="err-fatherOccupation" message={errors.fatherOccupation} />
        </div>

        {/* 3. MOTHER'S DETAILS */}
        <SectionBadge
          step="03"
          title="Mother’s Details"
          subtitle="Contact & occupation"
        />

        <div className="sm:col-span-2">
          <label htmlFor="field-motherName" className={labelClass}>
            Mother’s full name <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-motherName"
            name="motherName"
            type="text"
            required
            value={values.motherName}
            onChange={(e) => updateField('motherName', e.target.value)}
            aria-invalid={Boolean(errors.motherName)}
            aria-describedby={errors.motherName ? 'err-motherName' : undefined}
            placeholder="Mother’s full name"
            className={cn(fieldClass, errors.motherName && errorFieldClass)}
          />
          <FieldError id="err-motherName" message={errors.motherName} />
        </div>

        <div>
          <label htmlFor="field-motherMobile" className={labelClass}>
            Mother’s mobile number <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-motherMobile"
            name="motherMobile"
            type="tel"
            inputMode="tel"
            required
            value={values.motherMobile}
            onChange={(e) => updateField('motherMobile', e.target.value)}
            aria-invalid={Boolean(errors.motherMobile)}
            aria-describedby={errors.motherMobile ? 'err-motherMobile' : undefined}
            placeholder="e.g. 98765 43210"
            className={cn(fieldClass, errors.motherMobile && errorFieldClass)}
          />
          <FieldError id="err-motherMobile" message={errors.motherMobile} />
        </div>

        <div>
          <label htmlFor="field-motherOccupation" className={labelClass}>
            Mother’s occupation <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-motherOccupation"
            name="motherOccupation"
            type="text"
            required
            value={values.motherOccupation}
            onChange={(e) => updateField('motherOccupation', e.target.value)}
            aria-invalid={Boolean(errors.motherOccupation)}
            aria-describedby={errors.motherOccupation ? 'err-motherOccupation' : undefined}
            placeholder="e.g. Homemaker, Teacher, Healthcare"
            className={cn(fieldClass, errors.motherOccupation && errorFieldClass)}
          />
          <FieldError id="err-motherOccupation" message={errors.motherOccupation} />
        </div>

        {/* 4. PARENT / GUARDIAN DETAILS */}
        <SectionBadge
          step="04"
          title="Parent / Guardian Details"
          subtitle="Email, address & emergency contact"
        />

        <div>
          <label htmlFor="field-guardianEmail" className={labelClass}>
            Parent or guardian email <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-guardianEmail"
            name="guardianEmail"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.guardianEmail}
            onChange={(e) => updateField('guardianEmail', e.target.value)}
            aria-invalid={Boolean(errors.guardianEmail)}
            aria-describedby={errors.guardianEmail ? 'err-guardianEmail' : undefined}
            placeholder="parent@example.com"
            className={cn(fieldClass, errors.guardianEmail && errorFieldClass)}
          />
          <FieldError id="err-guardianEmail" message={errors.guardianEmail} />
        </div>

        <div>
          <label htmlFor="field-emergencyContact" className={labelClass}>
            Emergency contact number <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <input
            id="field-emergencyContact"
            name="emergencyContact"
            type="tel"
            inputMode="tel"
            required
            value={values.emergencyContact}
            onChange={(e) => updateField('emergencyContact', e.target.value)}
            aria-invalid={Boolean(errors.emergencyContact)}
            aria-describedby={errors.emergencyContact ? 'err-emergencyContact' : undefined}
            placeholder="Alternative / emergency phone"
            className={cn(fieldClass, errors.emergencyContact && errorFieldClass)}
          />
          <FieldError id="err-emergencyContact" message={errors.emergencyContact} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-residentialAddress" className={labelClass}>
            Residential address <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <textarea
            id="field-residentialAddress"
            name="residentialAddress"
            rows={3}
            required
            value={values.residentialAddress}
            onChange={(e) => updateField('residentialAddress', e.target.value)}
            aria-invalid={Boolean(errors.residentialAddress)}
            aria-describedby={
              errors.residentialAddress ? 'err-residentialAddress' : undefined
            }
            placeholder="House no., street/colony, village/town, mandal, district, PIN code"
            className={cn(
              'w-full resize-y rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[16px] leading-relaxed text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15 sm:text-[13.5px]',
              errors.residentialAddress && errorFieldClass,
            )}
          />
          <FieldError id="err-residentialAddress" message={errors.residentialAddress} />
        </div>

        {/* 5. ADMISSION PREFERENCES */}
        <SectionBadge
          step="05"
          title="Admission Preferences"
          subtitle="Academic year, boarding & questions"
        />

        <div>
          <label htmlFor="field-academicYear" className={labelClass}>
            Academic year <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <select
            id="field-academicYear"
            name="academicYear"
            required
            value={values.academicYear}
            onChange={(e) => updateField('academicYear', e.target.value)}
            aria-invalid={Boolean(errors.academicYear)}
            aria-describedby={errors.academicYear ? 'err-academicYear' : undefined}
            className={cn(
              fieldClass,
              'select-chevron appearance-none',
              errors.academicYear && errorFieldClass,
            )}
          >
            {academicYearOptions.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
          <FieldError id="err-academicYear" message={errors.academicYear} />
        </div>

        <div>
          <label htmlFor="field-classPref" className={labelClass}>
            Class seeking admission <span className="text-crimson" aria-hidden="true">*</span>
          </label>
          <select
            id="field-classPref"
            name="classPref"
            required
            value={values.classSeeking}
            onChange={(e) => updateField('classSeeking', e.target.value)}
            className={cn(
              fieldClass,
              'select-chevron appearance-none',
              errors.classSeeking && errorFieldClass,
            )}
          >
            <option value="" disabled>
              Synced with Student Details
            </option>
            {classOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className={labelClass}>
            Accommodation preference <span className="text-crimson" aria-hidden="true">*</span>
          </span>
          <div
            id="field-accommodation"
            tabIndex={-1}
            role="radiogroup"
            aria-label="Accommodation preference"
            className="grid gap-3 sm:grid-cols-2"
          >
            {(['Day Scholar', 'Hostel'] as const).map((option) => {
              const selected = values.accommodation === option
              return (
                <label
                  key={option}
                  className={cn(
                    'flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all',
                    selected
                      ? 'border-blue bg-blue/[0.06] ring-2 ring-blue/20'
                      : 'border-ink/15 bg-paper hover:border-ink/30',
                    errors.accommodation && !selected && 'border-crimson/50',
                  )}
                >
                  <div>
                    <p className="text-[13.5px] font-bold text-ink">{option}</p>
                    <p className="mt-0.5 text-[11px] text-body">
                      {option === 'Day Scholar'
                        ? 'Daily commute / school transport enquiry'
                        : 'Residential hostel enquiry (office confirms eligibility)'}
                    </p>
                  </div>
                  <input
                    type="radio"
                    name="accommodation"
                    value={option}
                    checked={selected}
                    onChange={() => updateField('accommodation', option)}
                    className="h-4 w-4 shrink-0 accent-[#0e5aa7]"
                  />
                </label>
              )
            })}
          </div>
          <FieldError id="err-accommodation" message={errors.accommodation} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-previousAcademicDetails" className={labelClass}>
            Previous academic details{' '}
            <span className="normal-case tracking-normal font-medium text-body/55">
              (optional)
            </span>
          </label>
          <textarea
            id="field-previousAcademicDetails"
            name="previousAcademicDetails"
            rows={3}
            value={values.previousAcademicDetails}
            onChange={(e) => updateField('previousAcademicDetails', e.target.value)}
            placeholder="Last class passed, school board (CBSE/State/ICSE), or any academic strengths/support needed."
            className="w-full resize-y rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[16px] leading-relaxed text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15 sm:text-[13.5px]"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-additionalQuestions" className={labelClass}>
            Additional questions or requirements{' '}
            <span className="normal-case tracking-normal font-medium text-body/55">
              (optional)
            </span>
          </label>
          <textarea
            id="field-additionalQuestions"
            name="additionalQuestions"
            rows={3}
            value={values.additionalQuestions}
            onChange={(e) => updateField('additionalQuestions', e.target.value)}
            placeholder="Questions about fee structure, school bus route, hostel availability, IIT/Olympiad stream, or preferred campus visit date."
            className="w-full resize-y rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[16px] leading-relaxed text-ink outline-none transition-colors placeholder:text-body/45 focus:border-blue focus:ring-2 focus:ring-blue/15 sm:text-[13.5px]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            className={cn(
              'flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-[12px] leading-relaxed text-body transition-colors',
              errors.consent
                ? 'border-crimson/60 bg-crimson/[0.04]'
                : 'border-ink/10 bg-chalk/70',
            )}
          >
            <input
              id="field-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => updateField('consent', e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#0e5aa7]"
            />
            <span>
              I confirm the details above are accurate and understand this is an{' '}
              <strong className="text-ink">admission enquiry only</strong>. Sending
              this enquiry does not confirm admission, guarantee a seat, or lock in
              any fee. No personal data is stored on this website.
            </span>
          </label>
          <FieldError id="err-consent" message={errors.consent} />
        </div>

        {Object.keys(errors).length > 0 && (
          <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl border border-crimson/30 bg-crimson/[0.06] p-4 text-[12px] text-crimson">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              Please complete the highlighted required fields above before sending
              your admission enquiry.
            </p>
          </div>
        )}

        <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="submit"
            variant="whatsapp"
            size="lg"
            className="w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Review &amp; Send Enquiry on WhatsApp
          </Button>

          <p className="text-[11px] leading-relaxed text-body/70">
            Office WhatsApp: {school.whatsapp.display} · Call{' '}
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
          className="mt-7 rounded-3xl border border-[#1c9b57]/30 bg-[#1c9b57]/[0.06] p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#157a44]"
              aria-hidden="true"
            />
            <div className="flex-1">
              <p className="text-[13.5px] font-bold text-ink">
                Your enquiry summary is ready to send on WhatsApp.
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-body">
                A new tab should have opened with your pre-filled enquiry for the KGR
                High School office ({school.whatsapp.display}). Review the message and
                press Send in WhatsApp, or copy the formatted summary below.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={whatsappUrl(sentMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#157a44] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#116437]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Open WhatsApp again
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/35"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#157a44]" aria-hidden="true" />
                      Copied summary
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy enquiry text
                    </>
                  )}
                </button>
              </div>

              <details className="mt-4 rounded-2xl border border-ink/10 bg-paper p-4">
                <summary className="cursor-pointer text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                  Preview compiled enquiry summary
                </summary>
                <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-[12px] leading-relaxed text-body">
                  {sentMessage}
                </pre>
              </details>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
