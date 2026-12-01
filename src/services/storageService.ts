import type { PlaybackPreferences, StoredAppState } from '@/types/preferences'
import type { PresentationConfig } from '@/types/presentation'

const STORAGE_KEYS = {
  APP_STATE: 'christmas_atmosphere_state_v1',
  PRESENTATION: 'christmas_atmosphere_presentation_v1',
} as const

export const DEFAULT_PREFERENCES: PlaybackPreferences = {
  volume: 0.6,
  muted: true, // Audio must remain muted until explicit user interaction
  transition: 'crossfade',
  transitionDurationMs: 1200,
  shuffle: true,
  tvMode: false,
  preferredResolution: 'auto',
  inactivityTimeoutMs: 4000,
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
      preferences: {
        ...DEFAULT_PREFERENCES,
        ...(parsed.preferences ?? {}),
        // Always start muted on fresh page load to respect browser autoplay policies
        muted: true,
      },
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
