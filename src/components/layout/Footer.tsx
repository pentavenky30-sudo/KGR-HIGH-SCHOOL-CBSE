import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { SocialIcon } from '@/components/shared/SocialIcon'
import {
  footerLinks,
  school,
  whatsappUrl,
} from '@/data/school'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div
        className="pointer-events-none absolute inset-0 grid-lines opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative pb-10 pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" aria-label="KGR High School — home">
              <Logo tone="light" showMotto />
            </Link>
            <p className="mt-6 max-w-xs text-[13px] leading-[1.9] text-paper/55">
              A CBSE school in Mothe, Jagtial, teaching children from
              pre-primary (UKG) through Class X — guided by our motto, “{school.motto}”.
            </p>
            <div className="mt-6 flex gap-2.5">
              {school.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${school.name} on ${social.label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/65 transition-colors hover:border-gold/60 hover:text-gold"
                >
                  <SocialIcon name={social.label} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              Explore
            </p>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="inline-flex min-h-8 items-center text-[13px] text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              Campus
            </p>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.campus.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="inline-flex min-h-8 items-center text-[13px] text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              Contact
            </p>
            <address className="mt-5 not-italic">
              <p className="text-[13px] leading-[1.85] text-paper/60">
                {school.addressLines.map((line, index) => (
                  <span key={line} className="block">
                    {line}
                    {index === school.addressLines.length - 1 ? '.' : ','}
                  </span>
                ))}
              </p>
              <div className="mt-4 space-y-1.5">
                {school.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="block text-[13px] text-paper/70 transition-colors hover:text-gold"
                  >
                    {phone.display}
                    <span className="ml-2 text-[10px] uppercase tracking-[0.14em] text-paper/30">
                      {phone.label}
                    </span>
                  </a>
                ))}
              </div>
            </address>

            <a
              href={whatsappUrl(
                'Hello KGR High School, I would like to ask about the school.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-paper/75 transition-colors hover:border-gold/60 hover:text-gold"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp {school.whatsapp.display}
            </a>

            <p className="mt-5 text-[10.5px] leading-relaxed text-paper/35">
              Visiting hours are listed on the official school website in two
              different versions. Please call the office before travelling.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 text-[10.5px] leading-relaxed text-paper/35 md:flex-row md:items-start md:justify-between">
            <p className="max-w-2xl">
              © {currentYear} KGR High School, Mothe, Jagtial. Affiliation No.{' '}
              {school.affiliationNo}. The affiliation number and other details
              are reproduced from school-published material — please verify
              current particulars with the school office or the CBSE school
              directory.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              <span>CBSE · {school.classes}</span>
              <a
                href={school.website}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-paper/70"
              >
                Official site ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
