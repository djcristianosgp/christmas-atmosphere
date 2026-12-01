import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[#D9B66F]/15 text-[#D9B66F] border border-[#D9B66F]/30',
        pine: 'bg-[#164B36]/60 text-[#F5F2EA] border border-[#164B36]',
        crimson: 'bg-[#B83232]/25 text-[#fca5a5] border border-[#B83232]/40',
        muted: 'bg-white/10 text-[#F5F2EA]/80 border border-white/10',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
