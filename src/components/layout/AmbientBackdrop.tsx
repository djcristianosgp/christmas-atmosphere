import { useReducedMotion } from '@/hooks/useDeviceCapabilities'

const STARS = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: `${(i * 41 + 7) % 98}%`,
  top: `${(i * 23 + 4) % 68}%`,
  delay: `${(i % 7) * 0.65}s`,
  size: i % 4 === 0 ? 2.8 : 1.8,
}))

const DISTANT_VILLAGE_LIGHTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 59) % 88)}%`,
  bottom: `${3 + (i % 4) * 1.4}%`,
  delay: `${(i % 6) * 0.8}s`,
  size: i % 3 === 0 ? 4 : 3,
}))

const GENTLE_FLAKES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 47 + 11) % 98}%`,
  duration: `${16 + (i % 5) * 4}s`,
  delay: `-${(i * 2.3) % 18}s`,
  size: i % 5 === 0 ? 4.5 : i % 2 === 0 ? 2.8 : 1.8,
  opacity: i % 5 === 0 ? 0.32 : 0.22,
}))

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#070C18] via-[#0D1628] to-[#121F36]"
    >
      {/* Layered volumetric glows (hearth gold, pine emerald, velvet crimson) */}
      <div className="absolute -left-36 -top-36 h-[560px] w-[560px] rounded-full bg-[#164B36]/22 blur-[145px]" />
      <div className="absolute -bottom-36 right-0 h-[620px] w-[620px] rounded-full bg-[#D9B66F]/14 blur-[165px]" />
      <div className="absolute left-1/2 top-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#9E2A2B]/10 blur-[155px]" />
      <div className="absolute bottom-0 left-1/3 h-[260px] w-[520px] -translate-x-1/2 rounded-full bg-[#E59A46]/10 blur-[130px]" />

      {/* Subtle twinkling starlight */}
      {STARS.map((star) => (
        <span
          key={star.id}
          className={prefersReducedMotion ? 'absolute rounded-full bg-[#F5F2EA]/35' : 'animate-twinkle absolute rounded-full bg-[#F5F2EA]/55'}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Gentle depth-sorted snowfall */}
      {!prefersReducedMotion &&
        GENTLE_FLAKES.map((flake) => (
          <span
            key={flake.id}
            className="animate-backdrop-snow absolute -top-3 rounded-full bg-[#F5F2EA]"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}

      {/* Distant alpine horizon silhouette & warm village lights */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-28 w-full opacity-55 sm:h-36"
      >
        <path
          d="M0,120 Q180,68 360,104 T740,88 T1120,106 T1440,78 L1440,160 L0,160 Z"
          fill="#080F1E"
        />
        <path
          d="M0,136 Q240,98 520,126 T980,112 T1440,128 L1440,160 L0,160 Z"
          fill="#050913"
        />
      </svg>

      {DISTANT_VILLAGE_LIGHTS.map((light) => (
        <span
          key={light.id}
          className={prefersReducedMotion ? 'absolute rounded-full bg-[#E59A46]/35 blur-[1px]' : 'animate-twinkle absolute rounded-full bg-[#F5B041]/55 blur-[1px]'}
          style={{
            left: light.left,
            bottom: light.bottom,
            width: `${light.size}px`,
            height: `${light.size}px`,
            animationDelay: light.delay,
          }}
        />
      ))}
    </div>
  )
}
