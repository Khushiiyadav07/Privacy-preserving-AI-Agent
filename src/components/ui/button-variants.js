import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'rounded-full bg-[var(--accent-blue)] text-white shadow-sm hover:brightness-110',
        cyan:
          'rounded-full bg-[var(--accent-cyan)] text-[#0B102B] font-semibold shadow-sm hover:brightness-110 dark:text-[#0B102B]',
        outline:
          'rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--text-primary)] hover:border-[var(--accent-cyan)] hover:bg-[var(--bg-secondary)]',
        ghost:
          'rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]',
        secondary:
          'rounded-lg bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-surface)]',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 px-3.5 text-xs',
        lg: 'h-11 px-6 text-sm font-semibold',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
