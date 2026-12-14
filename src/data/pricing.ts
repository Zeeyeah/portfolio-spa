export type PricePart = number | string

export type Tier = {
  index: string
  name: string
  shortName: string
  kicker: string
  price: PricePart[]
  features: string[]
  recommended?: boolean
  variant: 'dark' | 'light' | 'experimental'
}

export const tiers: Tier[] = [
  {
    index: '01',
    name: 'Starter',
    shortName: 'Starter',
    kicker: 'Clean & considered',
    price: [25000],
    variant: 'dark',
    features: [
      'Custom visual design',
      'Responsive mobile and desktop',
      'About, projects, experience, contact',
      'Subtle animations',
    ],
  },
  {
    index: '02',
    name: 'Creative',
    shortName: 'Creative',
    kicker: 'Motion-led',
    price: [40000, 50000],
    recommended: true,
    variant: 'light',
    features: [
      'Everything in Starter',
      'Custom interactions and transitions',
      'GSAP animations',
      'Creative project presentations',
      'Smooth scrolling and micro-interactions',
      'SEO and performance optimisation',
      'Custom Art / Illustrations (no AI)',
    ],
  },
  {
    index: '03',
    name: 'Premium / Experimental',
    shortName: 'Premium',
    kicker: 'Art-directed & WebGL',
    price: [70000, '1L+'],
    variant: 'experimental',
    features: [
      'Unique art direction',
      'Advanced GSAP animations',
      'Three.js / WebGL elements',
      'Custom shaders or 3D scenes',
      'More elaborate interactions',
    ],
  },
]

export const formatINR = (n: number) => n.toLocaleString('en-IN')

/** Compact price label, e.g. "₹40k–50k" or "₹70k–1L+". */
export const shortPrice = (parts: PricePart[]) =>
  '₹' + parts.map((p) => (typeof p === 'number' ? `${p / 1000}k` : p)).join('–')
