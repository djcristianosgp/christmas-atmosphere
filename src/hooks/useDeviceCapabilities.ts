import * as React from 'react'
import type { QualityTier } from '@/types/world'

export type ResolvedQualityTier = 'economico' | 'equilibrado' | 'cinematografico'

export interface QualityProfile {
  tier: ResolvedQualityTier
  dprCap: number
  particleMultiplier: number
  frameIntervalMs: number
  enableSoftGlows: boolean
  prefersReducedMotion: boolean
}

export function detectHardwareQualityTier(prefersReducedMotion: boolean): ResolvedQualityTier {
  if (prefersReducedMotion) return 'economico'
  if (typeof window === 'undefined') return 'equilibrado'

  const cores = navigator.hardwareConcurrency ?? 4
  const navWithMemory = navigator as Navigator & { deviceMemory?: number }
  const memoryGb = navWithMemory.deviceMemory ?? 4
  const pixels = window.screen.width * window.screen.height

  if (cores <= 2 || memoryGb <= 2) {
    return 'economico'
  }
  if (cores >= 8 && memoryGb >= 8 && pixels >= 1920 * 1080) {
    return 'cinematografico'
  }
  return 'equilibrado'
}

export function buildQualityProfile(
  requested: QualityTier,
  prefersReducedMotion: boolean,
): QualityProfile {
  const tier: ResolvedQualityTier =
    requested === 'auto' ? detectHardwareQualityTier(prefersReducedMotion) : requested

  if (prefersReducedMotion) {
    return {
      tier,
      dprCap: 1.25,
      particleMultiplier: 0.25,
      frameIntervalMs: 50, // 20fps calm refresh when reduced motion is requested
      enableSoftGlows: true,
      prefersReducedMotion: true,
    }
  }

  switch (tier) {
    case 'economico':
      return {
        tier: 'economico',
        dprCap: 1,
        particleMultiplier: 0.45,
        frameIntervalMs: 33, // ~30fps
        enableSoftGlows: false,
        prefersReducedMotion: false,
      }
    case 'cinematografico':
      return {
        tier: 'cinematografico',
        dprCap: 2,
        particleMultiplier: 1.2,
        frameIntervalMs: 16, // ~60fps
        enableSoftGlows: true,
        prefersReducedMotion: false,
      }
    case 'equilibrado':
    default:
      return {
        tier: 'equilibrado',
        dprCap: 1.5,
        particleMultiplier: 0.85,
        frameIntervalMs: 16, // ~60fps
        enableSoftGlows: true,
        prefersReducedMotion: false,
      }
  }
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function useQualityProfile(requestedTier: QualityTier): QualityProfile {
  const prefersReducedMotion = useReducedMotion()
  return React.useMemo(
    () => buildQualityProfile(requestedTier, prefersReducedMotion),
    [requestedTier, prefersReducedMotion],
  )
}
