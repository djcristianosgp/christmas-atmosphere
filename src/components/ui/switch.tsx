import { cn } from '@/lib/utils'

interface SwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  id?: string
  'aria-label'?: string
}

export function Switch({ checked, onCheckedChange, id, ...props }: SwitchProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors',
        checked
          ? 'border-[#D9B66F] bg-[#D9B66F]'
          : 'border-white/20 bg-white/10',
      )}
      {...props}
    >
      <span
        className={cn(
          'pointer-events-none block h-4 w-4 rounded-full transition-transform',
          checked ? 'translate-x-5.5 bg-[#101827]' : 'translate-x-1 bg-[#F5F2EA]',
        )}
      />
    </button>
  )
}
