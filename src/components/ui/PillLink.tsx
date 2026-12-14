import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type PillLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
  /** Opens in a new tab. */
  external?: boolean
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

/** Outlined pill that fills white from the bottom on hover. */
export function PillLink({ href, children, className = '', external, onClick }: PillLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative inline-flex min-h-[44px] w-fit items-center gap-3 overflow-hidden rounded-full border border-white/25 px-5 py-3 text-xs uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:border-white hover:text-black md:px-6 md:py-3.5 ${className}`}
    >
      <span
        className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        aria-hidden
      />
      <span className="relative">{children}</span>
      <ArrowUpRight
        size={16}
        className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
        aria-hidden
      />
    </Link>
  )
}
