import type { Metadata } from 'next'
import QuotePage from '@/components/quote/QuotePage'

export const metadata: Metadata = {
  title: 'Quotation — Ziya Uddin',
  description: 'Portfolio website design and development: Starter, Creative and Premium / Experimental tiers.',
}

export default function Page() {
  return <QuotePage />
}
