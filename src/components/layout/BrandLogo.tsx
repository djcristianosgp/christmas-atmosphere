import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  compact?: boolean
  className?: string
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9B66F]/40 bg-gradient-to-br from-[#164B36] to-[#101827] shadow-lg shadow-[#D9B66F]/10">
        <Sparkles className="h-5 w-5 text-[#D9B66F]" />
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#B83232] ring-2 ring-[#101827]" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-wide text-[#F5F2EA]">
            Christmas <span className="text-[#D9B66F]">Atmosphere</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F2EA]/55">
            Ambient Holiday Visuals
          </span>
        </div>
      )}
    </div>
  )
}
