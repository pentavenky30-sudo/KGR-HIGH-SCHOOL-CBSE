/**
 * KGR HIGH SCHOOL — single source of truth.
 *
 * Everything marked for confirmation should be verified with the school office
 * before publishing updates. Keep phone numbers, social links, affiliation
 * details and curriculum summaries here so they are edited in one place.
 */

export const school = {
  name: 'KGR High School',
  nameWithAffiliation: 'KGR High School (CBSE)',
  teluguName: 'కే జి ఆర్ పబ్లిక్ పాఠశాల',
  motto: 'The End Of Education Is Character',
  affiliationNo: '3630266',
  affiliationNote: 'Affiliated to CBSE, New Delhi',
  classes: 'Pre-primary (UKG) to Class X',
  addressLines: [
    'House No. 4-65/2/A, Opposite Petrol Bunk',
    'Gollapally Road, Mothe',
    'Jagtial, Telangana 505327',
  ],
  addressShort: 'Mothe, Gollapally Road, Jagtial, Telangana 505327',
  website: 'https://kgrps.com',
  websiteDisplay: 'kgrps.com',
  cbseDirectory:
    'http://cbseaff.nic.in/cbse_aff/schdir_Report/userview.aspx',
  phones: [
    { label: 'School office', display: '099499 97627', tel: '+919949997627' },
    { label: 'Alternate number', display: '99894 77127', tel: '+919989477127' },
  ],
  whatsapp: {
    display: '8096192354',
    international: '918096192354',
  },
  email: '', // No public school email was supplied. Keep empty rather than inventing one.
  mapsQuery:
    'KGR High School, Mothe, Gollapally Road, Jagtial, Telangana 505327',
  mapEmbed:
    'https://www.google.com/maps?q=KGR+High+School+Mothe+Gollapally+Road+Jagtial+Telangana+505327&output=embed',
  mapDirections:
    'https://www.google.com/maps/dir/?api=1&destination=KGR+High+School+Mothe+Gollapally+Road+Jagtial+Telangana+505327',
  socials: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/kgreddy11',
      handle: 'kgreddy11',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/kgr_high_school?igsh=MWVoc2t1dTU0Y2txOA==',
      handle: '@kgr_high_school',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@schsjgl7132',
      handle: '@schsjgl7132',
    },
  ],
  promoVideo: {
    id: 'T9g-zE-1KIU',
    url: 'https://www.youtube.com/watch?v=T9g-zE-1KIU',
    title: 'KGR High School (CBSE), Jagtial — Official School Video',
    caption: 'Watch KGR High School’s official promotional video on YouTube.',
  },
  visitingHours: [
    {
      range: 'Monday – Saturday, 9:00 AM – 4:00 PM',
      source: 'As listed in one section of the school website',
    },
    {
      range: 'Monday – Saturday, 9:00 AM – 5:30 PM',
      source: 'As listed in another section of the school website',
    },
  ],
  visitingHoursNote:
    'The school website lists two different closing times. Please call the office before travelling; these hours are pending confirmation.',
} as const

export const classOptions = [
  'Pre-primary',
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
] as const

export const academicYearOptions = ['2026–27', '2027–28'] as const

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Fees', href: '/fees' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const

export const campusLinks = [
  {
    label: 'Infrastructure & Facilities',
    href: '/facilities',
    description: 'Computer lab, 3,500+ title library, science lab, playgrounds and indoor games.',
  },
  {
    label: 'Co-Curricular Activities',
    href: '/co-curricular',
    description: 'Kickboxing, South Indian drama, music, District Science Fair, skating and basketball.',
  },
  {
    label: 'Student Life',
    href: '/student-life',
    description: 'Sport, yoga, festivals and life beyond the classroom.',
  },
  {
    label: 'Achievements',
    href: '/achievements',
    description: 'NSEJS & RMO 2024 recognition and national selections.',
  },
  {
    label: 'Homework & Resources',
    href: '/resources',
    description: 'Branch homework sheets, official portals, CBSE and NCERT links.',
  },
] as const

export const footerLinks = {
  explore: [
    { label: 'Home', href: '/' },
    { label: 'About the School', href: '/about' },
    { label: 'Academics (UKG – Class X)', href: '/academics' },
    { label: 'Admissions Enquiry', href: '/admissions' },
    { label: 'Fees & Uniform Info', href: '/fees' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Contact & Directions', href: '/contact' },
  ],
  campus: [
    { label: 'Infrastructure Facilities', href: '/facilities' },
    { label: 'Co-Curricular Activities', href: '/co-curricular' },
    { label: 'Student Life', href: '/student-life' },
    { label: 'Photo Gallery', href: '/gallery' },
    { label: 'Homework & Resources', href: '/resources' },
  ],
} as const

export const achievements = {
  year: '2024',
  headline: 'State-topper recognition in NSEJS & RMO',
  intro:
    'In 2024, KGR students earned state-topper recognition in the National Standard Examination in Junior Science (NSEJS) and the Regional Mathematical Olympiad (RMO).',
  items: [
    {
      code: 'NSEJS',
      year: '2024',
      label: 'State-topper recognition',
      title: 'National Standard Examination in Junior Science',
      description:
        'KGR students achieved state-topper recognition in NSEJS 2024 — a national-level science olympiad pathway for young students.',
      namedStudent: null,
    },
    {
      code: 'RMO',
      year: '2024',
      label: 'National-level selection',
      title: 'Regional Mathematical Olympiad',
      description:
        'K. Thapaswi was congratulated by the school for national-level selection in RMO-2024.',
      namedStudent: 'K. Thapaswi',
    },
  ],
} as const

export const resourceLinks = {
  homework: [
    {
      school: 'KGR High School',
      label: 'KGR homework spreadsheet',
      href: 'https://docs.google.com/spreadsheets/d/1G40CbyFWWoHaoFBlDuSssd6RF6eSdQyCUUWvhE8fssY/edit?usp=sharing',
      note: 'Opens the school’s Google Sheet in a new tab.',
      primary: true,
    },
    {
      school: 'Vidyanagar',
      label: 'Vidyanagar homework spreadsheet',
      href: 'https://docs.google.com/spreadsheets/d/1cmlzKODVNz8T9_n4Glc93YUzPJlTONeAXTJj5w2bRQg/edit?gid=1927012510#gid=1927012510',
      note: 'Opens the school’s Google Sheet in a new tab.',
      primary: true,
    },
    {
      school: 'Concept branch',
      label: 'Concept homework spreadsheet',
      href: 'https://docs.google.com/spreadsheets/d/1jXMbkXNaWhtxrtbbCzQ2zlbyblAdtWTRoRWyZ907FaE/edit#gid=1927012510',
      note: 'Another branch spreadsheet listed on the school website.',
      primary: false,
    },
  ],
  schoolPortals: [
    {
      title: 'Fees, marks & attendance',
      description:
        'The school’s own portal for fee, exam-mark and attendance details.',
      href: 'https://sheet-fetch-kgrstocks.replit.app/',
      external: true,
      tag: 'School portal',
    },
    {
      title: 'Fees information page',
      description:
        'The official fees page on the school website. Verify current fees directly with the office.',
      href: 'https://kgrps.com/fees',
      external: true,
      tag: 'Official page',
    },
    {
      title: 'Exams information page',
      description:
        'The official examinations page on the school website.',
      href: 'https://kgrps.com/exams',
      external: true,
      tag: 'Official page',
    },
    {
      title: 'Student notices',
      description:
        'Notices published by the school. The school office remains the final point of confirmation.',
      href: 'https://kgrps.com/notes',
      external: true,
      tag: 'Official page',
    },
    {
      title: 'Downloads',
      description:
        'Forms and documents shared on the official school website.',
      href: 'https://kgrps.com/downloads',
      external: true,
      tag: 'Official page',
    },
    {
      title: 'Textbooks',
      description:
        'Textbook information published on the official school website.',
      href: 'https://kgrps.com/textbooks',
      external: true,
      tag: 'Official page',
    },
  ],
  conceptResources: [
    {
      title: 'CBSE Academic website',
      description:
        'Official CBSE curriculum, circulars and academic resources.',
      href: 'https://www.cbse.gov.in/',
    },
    {
      title: 'NCERT textbooks',
      description:
        'Official NCERT textbook portal for school-level reading.',
      href: 'https://ncert.nic.in/textbook.php',
    },
    {
      title: 'School photo gallery',
      description:
        'The school’s official photo gallery on kgrps.com.',
      href: 'https://kgrps.com/photo-gallery',
    },
  ],
} as const

export const admissionsFaq = [
  {
    q: 'Does submitting this form admit my child?',
    a: 'No. This is an admission enquiry only. Nothing is stored on a server and no seat is reserved or confirmed by sending it. The school office will explain the formal admission steps and current availability.',
  },
  {
    q: 'How is my family’s enquiry sent and protected?',
    a: 'This website does not store student or parent information in any database. When you submit the form, your browser prepares a formatted summary that you can review and send directly to the official school WhatsApp number (8096192354), or copy to share by phone/visit.',
  },
  {
    q: 'Are seats available right now?',
    a: 'This website does not display live seat availability, and we will not guess. Please contact the school office for the current position for your child’s class.',
  },
  {
    q: 'What are the fees and hostel options?',
    a: 'Historical reference schedules from 2020–21 do not reflect current fees. Current Day Scholar and Hostel fee details are shared directly by the school office — see the Fees page or ask on WhatsApp.',
  },
  {
    q: 'Which classes does KGR offer?',
    a: 'KGR High School offers CBSE education from Pre-primary (UKG) to Class X.',
  },
  {
    q: 'What documents should we bring?',
    a: 'Document requirements (such as birth certificate, transfer certificate from previous school, and photographs) can vary by class. The school office will share the current checklist before your visit.',
  },
] as const

export const contactFaq = [
  {
    q: 'When is the best time to visit?',
    a: 'The school website lists two different closing times (4:00 PM and 5:30 PM). Please call the office before travelling, and treat the confirmed timing as the official one.',
  },
  {
    q: 'How do I reach the campus?',
    a: 'The school is on Gollapally Road, Mothe, opposite the petrol bunk. Use the Google Maps directions link on this page for turn-by-turn navigation.',
  },
  {
    q: 'Can I apply for admission online?',
    a: 'You can start a detailed admission enquiry on the Admissions page. Formal admission happens in person through the school office; this website does not store data or reserve seats.',
  },
] as const

export function whatsappUrl(message?: string) {
  const text = message?.trim()
  return `https://wa.me/${school.whatsapp.international}${
    text ? `?text=${encodeURIComponent(text)}` : ''
  }`
}

export function phoneHref(tel: string) {
  return `tel:${tel}`
}
