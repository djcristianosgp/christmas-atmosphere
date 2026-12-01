import type { TransitionType } from './presentation'

export interface PlaybackPreferences {
  volume: number
  muted: boolean
  transition: TransitionType
  transitionDurationMs: number
  shuffle: boolean
  tvMode: boolean
  preferredResolution: 'auto' | '1920x1080' | '3840x2160'
  inactivityTimeoutMs: number
}

export interface StoredAppState {
  lastAtmosphereId: string | null
  favoriteSceneIds: string[]
  selectedSceneIds: string[]
  preferences: PlaybackPreferences
}
