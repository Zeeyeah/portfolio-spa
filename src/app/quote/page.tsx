import type { Metadata } from 'next'
import QuotePage from '@/components/quote/QuotePage'

const title = 'Quotation — Ziya Uddin'
const description =
  'Portfolio website design and development: Starter, Creative and Premium / Experimental tiers.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    images: [{ url: '/images/profile.jpeg', width: 1254, height: 1254, alt: 'Ziya Uddin' }],
  },
  twitter: { card: 'summary', title, description, images: ['/images/profile.jpeg'] },
}

export default function Page() {
  return <QuotePage />
}
