import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B66F] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#D9B66F] text-[#101827] hover:bg-[#e5c787] shadow-lg shadow-[#D9B66F]/15',
        crimson:
          'bg-[#B83232] text-[#F5F2EA] hover:bg-[#cc3d3d] shadow-lg shadow-[#B83232]/20',
        pine:
          'bg-[#164B36] text-[#F5F2EA] hover:bg-[#1d6045] border border-[#D9B66F]/25',
        outline:
          'border border-[#D9B66F]/30 bg-[#101827]/70 text-[#F5F2EA] hover:bg-[#D9B66F]/10 hover:border-[#D9B66F]/60',
        ghost:
          'text-[#F5F2EA]/80 hover:text-[#F5F2EA] hover:bg-white/10',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-13 px-7 text-base',
        tv: 'h-14 px-8 text-lg rounded-2xl',
        icon: 'h-11 w-11',
        'icon-lg': 'h-13 w-13 rounded-2xl',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'
