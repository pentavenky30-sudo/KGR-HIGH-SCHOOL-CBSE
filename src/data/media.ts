/**
 * Real photographs from the official KGR High School public website
 * (kgrps.com) and the school's public RMO-2024 announcement.
 *
 * `src` stays as the original JPEG fallback. `srcSet` offers compressed WebP
 * renditions at 400/640/900/1200 px plus the original, so phones download a
 * fraction of the desktop payload. Paths go through BASE_URL so the gallery
 * keeps working on the GitHub Pages project subpath.
 */

export const galleryCategories = [
  'All',
  'School campus',
  'Classrooms',
  'Sports',
  'Dance and music',
  'Cultural activities',
  'Science activities',
  'School events',
] as const

export type GalleryCategory = Exclude<(typeof galleryCategories)[number], 'All'>

export type Photo = {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  caption: string
  category: GalleryCategory
  tags?: GalleryCategory[]
  illustrative?: boolean
}

const image = (file: string, width: number, height: number) => {
  const base = file.replace(/\.jpg$/, '')
  const widths = [400, 640, 900, 1200].filter((w) => w < width)
  const srcSet = [
    ...widths.map(
      (w) => `${import.meta.env.BASE_URL}images/optimized/${base}-${w}.webp ${w}w`,
    ),
    `${import.meta.env.BASE_URL}images/${file} ${width}w`,
  ].join(', ')

  return {
    src: `${import.meta.env.BASE_URL}images/${file}`,
    srcSet,
    width,
    height,
  }
}

export const campusHero: Photo = {
  ...image('campus-building.jpg', 901, 676),
  alt: 'The yellow, blue and red facade of the KGR High School building in Mothe, Jagtial',
  caption: 'The school building, Mothe, Jagtial',
  category: 'School campus',
  tags: ['School campus'],
}

export const campusEntrance: Photo = {
  ...image('campus-hero.jpg', 1600, 1200),
  alt: 'The blue and white frontage of the KGR Public School building, with the school name above the entrance',
  caption: 'The school frontage on Gollapally Road',
  category: 'School campus',
  tags: ['School campus'],
}

export const classroomPhoto: Photo = {
  ...image('annual-day.jpg', 1600, 1067),
  alt: 'KGR students in navy blazers and striped ties listening at their desks during a lesson',
  caption: 'A classroom moment at KGR High School',
  category: 'Classrooms',
  tags: ['Classrooms'],
}

export const computerLabPhoto: Photo = {
  ...image('facility-4.jpg', 1600, 1067),
  alt: 'Two KGR students working together at a computer in the school laboratory',
  caption: 'Students learning in the computer laboratory',
  category: 'Classrooms',
  tags: ['Classrooms', 'Science activities'],
}

export const playgroundPhoto: Photo = {
  ...image('facility-3.jpg', 1600, 1067),
  alt: 'KGR students playing basketball on the school’s cemented playground court',
  caption: 'Basketball on the school playground',
  category: 'Sports',
  tags: ['Sports', 'School campus'],
}

export const yogaPhoto: Photo = {
  ...image('facility-1.jpg', 1600, 1067),
  alt: 'KGR students in yellow and orange activity uniforms taking part in a yoga session',
  caption: 'A yoga session on campus',
  category: 'Sports',
  tags: ['Sports', 'Cultural activities'],
}

export const sciencePhoto: Photo = {
  ...image('facility-2.jpg', 1600, 1067),
  alt: 'A KGR student examining a telescope in the science laboratory',
  caption: 'Hands-on exploration in the science lab',
  category: 'Science activities',
  tags: ['Science activities', 'Classrooms'],
}

export const celebrationPhoto: Photo = {
  ...image('gallery-1.jpg', 1600, 900),
  alt: 'KGR children celebrating a school event with colourful balloons and stage decorations',
  caption: 'A festive celebration on campus',
  category: 'Cultural activities',
  tags: ['Cultural activities', 'School events'],
}

export const educationalVisitPhoto: Photo = {
  ...image('gallery-2.jpg', 1600, 778),
  alt: 'KGR students wearing event ID badges alongside a faculty member during an outstation educational visit',
  caption: 'Students and faculty during an inter-school educational visit',
  category: 'School events',
  tags: ['School events', 'Cultural activities', 'Science activities'],
}

// Keep legacy export name so existing imports continue to work seamlessly.
export const treePlantingPhoto = educationalVisitPhoto

export const fireDrillPhoto: Photo = {
  ...image('gallery-3.jpg', 1600, 900),
  alt: 'A fire safety demonstration at KGR High School with fire officers and extinguishers',
  caption: 'Fire safety awareness demonstration at school',
  category: 'School events',
  tags: ['School events', 'School campus'],
}

export const rmoPosterPhoto: Photo = {
  ...image('rmo-poster.jpg', 1431, 960),
  alt: 'Official KGR High School announcement congratulating K. Thapaswi on national-level RMO-2024 selection',
  caption: 'KGR High School’s RMO-2024 national selection announcement',
  category: 'School events',
  tags: ['School events', 'Science activities'],
}

export const galleryPhotos: Photo[] = [
  campusHero,
  campusEntrance,
  classroomPhoto,
  computerLabPhoto,
  playgroundPhoto,
  yogaPhoto,
  sciencePhoto,
  celebrationPhoto,
  educationalVisitPhoto,
  fireDrillPhoto,
  rmoPosterPhoto,
]

/**
 * Separate AI-generated illustrative facility images (NOT actual KGR photographs).
 * Kept distinct from galleryPhotos so real school photographs and illustrative
 * facility visuals are always clearly distinguished.
 */
export const libraryIllustration: Photo = {
  ...image('facility-library.jpg', 1152, 864),
  alt: 'Illustrative depiction of a spacious school library and digital library with bookshelves, reading tables, desktop computers, and students studying',
  caption: 'Illustrative view — Library & Digital Library (3,500+ titles)',
  category: 'Classrooms',
  illustrative: true,
}

export const playgroundIllustration: Photo = {
  ...image('facility-playground.jpg', 1152, 864),
  alt: 'Illustrative depiction of an outdoor school sports ground matching the campus perimeter with students playing football and volleyball',
  caption: 'Illustrative view — Outdoor Playground & Sports Ground',
  category: 'Sports',
  illustrative: true,
}

export const indoorGamesIllustration: Photo = {
  ...image('facility-indoor-games.jpg', 1152, 864),
  alt: 'Illustrative depiction of a spacious indoor recreation hall with separate tables for carrom, chess, and table tennis',
  caption: 'Illustrative view — Indoor Games Hall (Chess, Carrom & recreation)',
  category: 'Sports',
  illustrative: true,
}

export const hostelIllustration: Photo = {
  ...image('facility-hostel.jpg', 1152, 864),
  alt: 'Illustrative depiction of a clean, sunlit residential school hostel room with wooden single beds, study tables, and bookshelves',
  caption: 'Illustrative view — Student Hostel Accommodation',
  category: 'School campus',
  illustrative: true,
}
