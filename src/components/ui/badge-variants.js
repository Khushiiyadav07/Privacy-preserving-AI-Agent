import { cva } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#E2E8F0] bg-[#F8FAFC] text-[#142B52]',
        blue: 'border-blue-200 bg-blue-50/70 text-[#315EFB]',
        navy: 'border-[#142B52] bg-[#142B52] text-white',
        neutral: 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)
