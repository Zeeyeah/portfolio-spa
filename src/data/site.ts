export const EMAIL = 'zu0827992@gmail.com'

export const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/zeeyeahaha/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ziya-uddin-70622a24b/' },
  { name: 'GitHub', href: 'https://github.com/Zeeyeah' },
]

export const mailto = (subject?: string) =>
  subject ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : `mailto:${EMAIL}`

/** Sections of the home page, in scroll order. `id` matches the section's DOM id. */
export const homeSections = [
  { id: 'work', label: 'Work' },
  { id: 'lab', label: 'Lab' },
  { id: 'awards', label: 'Awards' },
  { id: 'about', label: 'About' },
]

/** True when a link has a real destination (not empty or a bare "#"). */
export const hasHref = (href?: string) => Boolean(href && href !== '#')
