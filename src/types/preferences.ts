import type { TransitionType } from './presentation'
import type {
  ExperienceSpeed,
  LivingEffectType,
  QualityTier,
  SoundLayerId,
} from './world'

export interface LivingEffectsPreferences {
  enabled: boolean
  snowIntensity: number // 0..1
  magicIntensity: number // 0..1
  effects: Record<LivingEffectType, boolean>
}

export interface SoundscapePreferences {
  musicEnabled: boolean
  /** Independent volume 0..1 per sound layer */
  layerVolumes: Record<SoundLayerId, number>
}

export interface PlaybackPreferences {
  volume: number
  muted: boolean
  transition: TransitionType
  transitionDurationMs: number
  shuffle: boolean
  tvMode: boolean
  immersiveMode: boolean
  preferredResolution: 'auto' | '1920x1080' | '3840x2160'
  inactivityTimeoutMs: number
  qualityTier: QualityTier
  experienceSpeed: ExperienceSpeed
  /** 0 means use scene/world recommendedDuration */
  sceneDurationSeconds: number
  livingEffects: LivingEffectsPreferences
  soundscape: SoundscapePreferences
}

export interface StoredAppState {
  lastAtmosphereId: string | null
  favoriteSceneIds: string[]
  selectedSceneIds: string[]
  preferences: PlaybackPreferences
}
