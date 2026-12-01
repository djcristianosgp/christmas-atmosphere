import type {
  LivingEffectsPreferences,
  PlaybackPreferences,
  SoundscapePreferences,
  StoredAppState,
} from '@/types/preferences'
import type { PresentationConfig } from '@/types/presentation'

const STORAGE_KEYS = {
  APP_STATE: 'christmas_atmosphere_state_v1',
  PRESENTATION: 'christmas_atmosphere_presentation_v1',
} as const

export const DEFAULT_LIVING_EFFECTS: LivingEffectsPreferences = {
  enabled: true,
  snowIntensity: 0.55,
  magicIntensity: 0.5,
  effects: {
    snow: true,
    twinklingLights: true,
    goldenReflections: true,
    distantLights: true,
    shootingStars: true,
    luminousParticles: true,
    sparkles: true,
    magicTrails: true,
    chimneySmoke: true,
    driftingClouds: true,
    softMist: true,
    treeSway: true,
    characterMotion: true,
  },
}

export const DEFAULT_SOUNDSCAPE: SoundscapePreferences = {
  musicEnabled: true,
  layerVolumes: {
    music: 0.45,
    fireplace: 0.55,
    wind: 0.35,
    bells: 0.35,
    village: 0.35,
  },
}

export const DEFAULT_PREFERENCES: PlaybackPreferences = {
  volume: 0.65,
  muted: true, // Audio must remain muted until explicit user interaction
  transition: 'crossfade',
  transitionDurationMs: 1600,
  shuffle: true,
  tvMode: false,
  immersiveMode: true,
  preferredResolution: 'auto',
  inactivityTimeoutMs: 4000,
  qualityTier: 'auto',
  experienceSpeed: 'balanced',
  sceneDurationSeconds: 0, // 0 = use World / Scene recommended duration
  livingEffects: DEFAULT_LIVING_EFFECTS,
  soundscape: DEFAULT_SOUNDSCAPE,
}

export const DEFAULT_APP_STATE: StoredAppState = {
  lastAtmosphereId: 'natal-aconchegante',
  favoriteSceneIds: [],
  selectedSceneIds: [],
  preferences: DEFAULT_PREFERENCES,
}

export const DEFAULT_PRESENTATION: PresentationConfig = {
  id: 'default-presentation',
  name: 'Minha Apresentação de Natal',
  slides: [],
  loop: true,
  updatedAt: new Date().toISOString(),
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function mergePreferences(
  saved?: Partial<PlaybackPreferences>,
  forceMutedOnBoot = false,
): PlaybackPreferences {
  const incoming = saved ?? {}
  return {
    ...DEFAULT_PREFERENCES,
    ...incoming,
    muted: forceMutedOnBoot ? true : (incoming.muted ?? DEFAULT_PREFERENCES.muted),
    livingEffects: {
      ...DEFAULT_LIVING_EFFECTS,
      ...(incoming.livingEffects ?? {}),
      effects: {
        ...DEFAULT_LIVING_EFFECTS.effects,
        ...(incoming.livingEffects?.effects ?? {}),
      },
    },
    soundscape: {
      ...DEFAULT_SOUNDSCAPE,
      ...(incoming.soundscape ?? {}),
      layerVolumes: {
        ...DEFAULT_SOUNDSCAPE.layerVolumes,
        ...(incoming.soundscape?.layerVolumes ?? {}),
      },
    },
  }
}

export const storageService = {
  getAppState(): StoredAppState {
    if (typeof window === 'undefined') return DEFAULT_APP_STATE
    const parsed = safeParse<Partial<StoredAppState>>(
      window.localStorage.getItem(STORAGE_KEYS.APP_STATE),
      {},
    )
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      preferences: mergePreferences(parsed.preferences, true),
    }
  },

  saveAppState(state: StoredAppState): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(state))
    } catch {
      // Ignore quota errors in restricted environments
    }
  },

  getPresentation(): PresentationConfig {
    if (typeof window === 'undefined') return DEFAULT_PRESENTATION
    const parsed = safeParse<Partial<PresentationConfig>>(
      window.localStorage.getItem(STORAGE_KEYS.PRESENTATION),
      {},
    )
    return {
      ...DEFAULT_PRESENTATION,
      ...parsed,
      slides: Array.isArray(parsed.slides) ? parsed.slides.slice(0, 10) : [],
    }
  },

  savePresentation(config: PresentationConfig): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.PRESENTATION,
        JSON.stringify({
          ...config,
          slides: config.slides.slice(0, 10),
          updatedAt: new Date().toISOString(),
        }),
      )
    } catch {
      // Ignore quota errors
    }
  },
}
