import * as React from 'react'
import { AppStateContext, type AppStateContextValue } from '@/hooks/useAppState'
import { storageService } from '@/services/storageService'
import type {
  LivingEffectsPreferences,
  PlaybackPreferences,
  SoundscapePreferences,
  StoredAppState,
} from '@/types/preferences'
import type { PresentationConfig, PresentationSlide, TransitionType } from '@/types/presentation'
import type { LivingEffectType, SoundLayerId } from '@/types/world'

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<StoredAppState>(() => storageService.getAppState())
  const [presentation, setPresentation] = React.useState<PresentationConfig>(() =>
    storageService.getPresentation(),
  )

  React.useEffect(() => {
    storageService.saveAppState(state)
  }, [state])

  React.useEffect(() => {
    storageService.savePresentation(presentation)
  }, [presentation])

  const setLastAtmosphere = React.useCallback((id: string) => {
    setState((prev) => ({ ...prev, lastAtmosphereId: id }))
  }, [])

  const toggleFavorite = React.useCallback((sceneId: string) => {
    setState((prev) => {
      const exists = prev.favoriteSceneIds.includes(sceneId)
      return {
        ...prev,
        favoriteSceneIds: exists
          ? prev.favoriteSceneIds.filter((id) => id !== sceneId)
          : [...prev.favoriteSceneIds, sceneId],
      }
    })
  }, [])

  const toggleSelectedScene = React.useCallback((sceneId: string) => {
    setState((prev) => {
      const exists = prev.selectedSceneIds.includes(sceneId)
      if (!exists && prev.selectedSceneIds.length >= 10) {
        return prev
      }
      return {
        ...prev,
        selectedSceneIds: exists
          ? prev.selectedSceneIds.filter((id) => id !== sceneId)
          : [...prev.selectedSceneIds, sceneId],
      }
    })
  }, [])

  const clearSelectedScenes = React.useCallback(() => {
    setState((prev) => ({ ...prev, selectedSceneIds: [] }))
  }, [])

  const updatePreferences = React.useCallback((patch: Partial<PlaybackPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }))
  }, [])

  const updateLivingEffects = React.useCallback(
    (patch: Partial<Omit<LivingEffectsPreferences, 'effects'>>) => {
      setState((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          livingEffects: {
            ...prev.preferences.livingEffects,
            ...patch,
          },
        },
      }))
    },
    [],
  )

  const toggleLivingEffect = React.useCallback((effect: LivingEffectType, enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        livingEffects: {
          ...prev.preferences.livingEffects,
          effects: {
            ...prev.preferences.livingEffects.effects,
            [effect]: enabled,
          },
        },
      },
    }))
  }, [])

  const updateSoundscape = React.useCallback(
    (patch: Partial<Omit<SoundscapePreferences, 'layerVolumes'>>) => {
      setState((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          soundscape: {
            ...prev.preferences.soundscape,
            ...patch,
          },
        },
      }))
    },
    [],
  )

  const updateSoundLayerVolume = React.useCallback((layer: SoundLayerId, volume: number) => {
    const clamped = Math.max(0, Math.min(1, volume))
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        soundscape: {
          ...prev.preferences.soundscape,
          layerVolumes: {
            ...prev.preferences.soundscape.layerVolumes,
            [layer]: clamped,
          },
        },
      },
    }))
  }, [])

  const addSlideToPresentation = React.useCallback((sceneId: string): boolean => {
    let added = false
    setPresentation((prev) => {
      if (prev.slides.length >= 10) return prev
      added = true
      const newSlide: PresentationSlide = {
        instanceId: `${sceneId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sceneId,
        durationSeconds: 16,
        transition: 'crossfade',
      }
      return { ...prev, slides: [...prev.slides, newSlide] }
    })
    return added
  }, [])

  const removeSlideFromPresentation = React.useCallback((instanceId: string) => {
    setPresentation((prev) => ({
      ...prev,
      slides: prev.slides.filter((s) => s.instanceId !== instanceId),
    }))
  }, [])

  const reorderSlides = React.useCallback((slides: PresentationSlide[]) => {
    setPresentation((prev) => ({ ...prev, slides: slides.slice(0, 10) }))
  }, [])

  const updateSlideConfig = React.useCallback(
    (
      instanceId: string,
      patch: Partial<Pick<PresentationSlide, 'durationSeconds' | 'transition'>>,
    ) => {
      setPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => (s.instanceId === instanceId ? { ...s, ...patch } : s)),
      }))
    },
    [],
  )

  const updatePresentationMeta = React.useCallback(
    (patch: Partial<Pick<PresentationConfig, 'name' | 'loop'>>) => {
      setPresentation((prev) => ({ ...prev, ...patch }))
    },
    [],
  )

  const importSelectedScenesToPresentation = React.useCallback(
    (defaultTransition: TransitionType = 'crossfade') => {
      setPresentation((prev) => {
        const slides: PresentationSlide[] = state.selectedSceneIds
          .slice(0, 10)
          .map((sceneId, i) => ({
            instanceId: `${sceneId}-${Date.now()}-${i}`,
            sceneId,
            durationSeconds: 16,
            transition: defaultTransition,
          }))
        return { ...prev, slides }
      })
    },
    [state.selectedSceneIds],
  )

  const value = React.useMemo<AppStateContextValue>(
    () => ({
      state,
      presentation,
      setLastAtmosphere,
      toggleFavorite,
      toggleSelectedScene,
      clearSelectedScenes,
      updatePreferences,
      updateLivingEffects,
      toggleLivingEffect,
      updateSoundscape,
      updateSoundLayerVolume,
      addSlideToPresentation,
      removeSlideFromPresentation,
      reorderSlides,
      updateSlideConfig,
      updatePresentationMeta,
      importSelectedScenesToPresentation,
    }),
    [
      state,
      presentation,
      setLastAtmosphere,
      toggleFavorite,
      toggleSelectedScene,
      clearSelectedScenes,
      updatePreferences,
      updateLivingEffects,
      toggleLivingEffect,
      updateSoundscape,
      updateSoundLayerVolume,
      addSlideToPresentation,
      removeSlideFromPresentation,
      reorderSlides,
      updateSlideConfig,
      updatePresentationMeta,
      importSelectedScenesToPresentation,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}
