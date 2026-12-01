import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ChristmasWorld } from '@/types/world'

interface WorldPortalTransitionProps {
  destinationWorld: ChristmasWorld | null
  active: boolean
  prefersReducedMotion: boolean
}

const PORTAL_STARS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 53) % 76)}%`,
  top: `${18 + ((i * 37) % 64)}%`,
  size: 2 + (i % 3) * 1.5,
  delay: `${(i % 5) * 120}ms`,
}))

/**
 * Special atmospheric passage transition displayed when moving between
 * scenes of different Christmas Worlds.
 */
export function WorldPortalTransition({
  destinationWorld,
  active,
  prefersReducedMotion,
}: WorldPortalTransitionProps) {
  if (!destinationWorld) return null

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden transition-opacity duration-700 ease-in-out',
        active ? 'opacity-100' : 'opacity-0',
      )}
    >
      {/* Chromatic veil tinted by destination World */}
      <div
        className="absolute inset-0 backdrop-blur-md"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${destinationWorld.visualGrade.glowColor} 0%, ${destinationWorld.visualGrade.horizonColor} 58%, rgba(8, 13, 24, 0.92) 100%)`,
        }}
      />

      {/* Subtle golden stardust motes */}
      {!prefersReducedMotion &&
        PORTAL_STARS.map((s) => (
          <span
            key={s.id}
            className="animate-twinkle absolute rounded-full bg-[#F5F2EA]/75"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          />
        ))}

      {/* Poetic Universe Passage Signature */}
      <div
        className={cn(
          'relative z-10 max-w-xl px-8 text-center transition-transform duration-700',
          !prefersReducedMotion && (active ? 'scale-100' : 'scale-95'),
        )}
      >
        <div
          className="mx-auto inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] backdrop-blur-md"
          style={{
            borderColor: `${destinationWorld.accentColor}66`,
            backgroundColor: 'rgba(11, 18, 32, 0.55)',
            color: destinationWorld.accentColor,
          }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {destinationWorld.numberLabel} • {destinationWorld.titleEn}
        </div>

        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F2EA] drop-shadow-lg sm:text-5xl">
          {destinationWorld.name}
        </h2>
        <p className="mt-2 text-sm text-[#F5F2EA]/80 sm:text-base">
          {destinationWorld.subtitle}
        </p>
      </div>
    </div>
  )
}
