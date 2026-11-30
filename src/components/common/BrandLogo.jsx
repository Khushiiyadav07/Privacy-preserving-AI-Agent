import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

export function BrandLogo({ className, compact = false }) {
  return (
    <Link
      to="/"
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]',
        className,
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-cyan)]/35 bg-[#14213D] text-[#00B8E8] shadow-xs transition-colors dark:bg-[#17234A]">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'font-semibold tracking-tight text-[var(--text-primary)] leading-tight transition-colors',
          compact ? 'text-sm' : 'text-sm sm:text-[15px]',
        )}
      >
        Privacy-Preserving AI Browser Agent
      </span>
    </Link>
  )
}
