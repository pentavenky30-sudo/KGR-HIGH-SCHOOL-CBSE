/**
 * Real photographs from the official KGR High School public website
 * (kgrps.com) and the school's public RMO-2024 announcement.
 *
 * If any photograph needs replacing, keep the same filename in
 * public/images/ or update this manifest only.
 *
 * Paths go through BASE_URL so the gallery keeps working when the site is
 * served from a GitHub Pages project subpath.
 */

export type Photo = {
  src: string
  alt: string
  caption: string
  category: 'Campus' | 'Learning' | 'Sport & Activities' | 'Celebrations' | 'Achievements'
}

const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const campusHero: Photo = {
  src: image('campus-building.jpg'),
  alt: 'The yellow, blue and red facade of the KGR High School building in Mothe, Jagtial',
  caption: 'The school building, Mothe, Jagtial',
  category: 'Campus',
}

export const campusEntrance: Photo = {
  src: image('campus-hero.jpg'),
  alt: 'The blue and white frontage of the KGR Public School building, with the school name above the entrance',
  caption: 'The school frontage on Gollapally Road',
  category: 'Campus',
}

export const classroomPhoto: Photo = {
  src: image('annual-day.jpg'),
  alt: 'KGR students in navy uniforms listening at their desks during a lesson',
  caption: 'A classroom moment at KGR',
  category: 'Learning',
}

export const computerLabPhoto: Photo = {
  src: image('facility-4.jpg'),
  alt: 'Two KGR students working together at a computer in the school laboratory',
  caption: 'The computer laboratory',
  category: 'Learning',
}

export const playgroundPhoto: Photo = {
  src: image('facility-3.jpg'),
  alt: 'KGR students playing basketball on the school playground',
  caption: 'Basketball on the school playground',
  category: 'Sport & Activities',
}

export const yogaPhoto: Photo = {
  src: image('facility-1.jpg'),
  alt: 'KGR students in yellow uniforms taking part in a yoga session outdoors',
  caption: 'A yoga session on campus',
  category: 'Sport & Activities',
}

export const sciencePhoto: Photo = {
  src: image('facility-2.jpg'),
  alt: 'A KGR student examining a telescope during a science activity',
  caption: 'A closer look at science',
  category: 'Learning',
}

export const celebrationPhoto: Photo = {
  src: image('gallery-1.jpg'),
  alt: 'KGR children celebrating a festival with colourful balloons and decorations',
  caption: 'A festival celebration on campus',
  category: 'Celebrations',
}

export const treePlantingPhoto: Photo = {
  src: image('gallery-2.jpg'),
  alt: 'KGR students and staff with saplings during a tree-planting activity',
  caption: 'A tree-planting activity',
  category: 'Sport & Activities',
}

export const fireDrillPhoto: Photo = {
  src: image('gallery-3.jpg'),
  alt: 'A fire safety demonstration at KGR High School with fire officers and extinguishers',
  caption: 'A fire safety demonstration',
  category: 'Campus',
}

export const rmoPosterPhoto: Photo = {
  src: image('rmo-poster.jpg'),
  alt: 'Official KGR High School announcement congratulating K. Thapaswi on national-level RMO-2024 selection',
  caption: 'The school’s RMO-2024 announcement',
  category: 'Achievements',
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
  treePlantingPhoto,
  fireDrillPhoto,
  rmoPosterPhoto,
]

export const galleryCategories = [
  'All',
  'Campus',
  'Learning',
  'Sport & Activities',
  'Celebrations',
  'Achievements',
] as const
