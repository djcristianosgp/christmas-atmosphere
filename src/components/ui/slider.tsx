import { cn } from '@/lib/utils'

interface SliderProps {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  className?: string
  'aria-label'?: string
}

export function Slider({
  value,
  min = 0,
  max = 1,
  step = 0.05,
  onChange,
  className,
  ...props
}: SliderProps) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className={cn(
        'h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-[#D9B66F]',
        className,
      )}
      {...props}
    />
  )
}
