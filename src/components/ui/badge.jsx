import { badgeVariants } from '@/components/ui/badge-variants'
import { cn } from '@/utils/cn'

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge }
