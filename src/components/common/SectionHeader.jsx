import { cn } from '@/utils/cn'

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
        {eyebrow}
      </p>
      <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      <div
        className={cn(
          'mt-3.5 h-0.5 w-12 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)]',
          align === 'center' ? 'mx-auto' : '',
        )}
      />
      <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  )
}
