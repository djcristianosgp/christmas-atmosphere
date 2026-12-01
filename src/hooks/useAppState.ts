import * as React from 'react'
import type {
  LivingEffectsPreferences,
  PlaybackPreferences,
  SoundscapePreferences,
  StoredAppState,
} from '@/types/preferences'
import type { PresentationConfig, PresentationSlide, TransitionType } from '@/types/presentation'
import type { LivingEffectType, SoundLayerId } from '@/types/world'

export interface AppStateContextValue {
  state: StoredAppState
  presentation: PresentationConfig
  setLastAtmosphere: (id: string) => void
  toggleFavorite: (sceneId: string) => void
  toggleSelectedScene: (sceneId: string) => void
  clearSelectedScenes: () => void
  updatePreferences: (patch: Partial<PlaybackPreferences>) => void
  updateLivingEffects: (patch: Partial<Omit<LivingEffectsPreferences, 'effects'>>) => void
  toggleLivingEffect: (effect: LivingEffectType, enabled: boolean) => void
  updateSoundscape: (patch: Partial<Omit<SoundscapePreferences, 'layerVolumes'>>) => void
  updateSoundLayerVolume: (layer: SoundLayerId, volume: number) => void
  addSlideToPresentation: (sceneId: string) => boolean
  removeSlideFromPresentation: (instanceId: string) => void
  reorderSlides: (slides: PresentationSlide[]) => void
  updateSlideConfig: (
    instanceId: string,
    patch: Partial<Pick<PresentationSlide, 'durationSeconds' | 'transition'>>,
  ) => void
  updatePresentationMeta: (patch: Partial<Pick<PresentationConfig, 'name' | 'loop'>>) => void
  importSelectedScenesToPresentation: (defaultTransition?: TransitionType) => void
}

export const AppStateContext = React.createContext<AppStateContextValue | null>(null)

export function useAppState(): AppStateContextValue {
  const ctx = React.useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider')
  return ctx
}
