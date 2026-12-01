export type WorldId =
  | 'cozy-christmas'
  | 'enchanted-village'
  | 'magic-of-christmas'
  | 'holy-night'

export type WorldPacing = 'contemplative' | 'tranquil' | 'dynamic' | 'sacred'

export type QualityTier = 'auto' | 'economico' | 'equilibrado' | 'cinematografico'

export type ExperienceSpeed = 'slow' | 'balanced' | 'dynamic'

export type LivingEffectType =
  | 'snow'
  | 'twinklingLights'
  | 'goldenReflections'
  | 'distantLights'
  | 'shootingStars'
  | 'luminousParticles'
  | 'sparkles'
  | 'magicTrails'
  | 'chimneySmoke'
  | 'driftingClouds'
  | 'softMist'
  | 'treeSway'
  | 'characterMotion'

export type SoundLayerId = 'music' | 'fireplace' | 'wind' | 'bells' | 'village'

export interface AmbientAudioCue {
  musicMood?: WorldId
  layers: Partial<Record<Exclude<SoundLayerId, 'music'>, number>>
}

export interface WorldVisualGrade {
  /** Subtle radial color tint applied to harmonize scenes within the World */
  tintColor: string
  /** Secondary shadow/horizon color */
  horizonColor: string
  /** Golden/warm glow accent */
  glowColor: string
  /** Vignette strength 0..1 */
  vignetteOpacity: number
}

export interface ChristmasWorld {
  id: WorldId
  /** Legacy atmosphere ID kept for seamless localStorage & route compatibility */
  legacyAtmosphereId: string
  numberLabel: string
  titleEn: string
  name: string
  subtitle: string
  description: string
  visualDirection: string
  elements: string[]
  accentColor: string
  previewImage: string
  pacing: WorldPacing
  recommendedSceneDurationSeconds: number
  recommendedTransitionMs: number
  visualGrade: WorldVisualGrade
  defaultAudioCue: AmbientAudioCue
  defaultEffects: {
    snowIntensity: number
    magicIntensity: number
    lightingEnabled: boolean
    environmentEnabled: boolean
  }
}
