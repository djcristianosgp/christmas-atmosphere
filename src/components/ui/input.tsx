import * as React from 'react'
import { cn } from '@/lib/utils'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'flex h-11 w-full rounded-xl border border-[#D9B66F]/25 bg-[#0d1422]/80 px-4 py-2 text-sm text-[#F5F2EA] placeholder:text-[#F5F2EA]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B66F] disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'
