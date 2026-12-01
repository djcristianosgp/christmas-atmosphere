import * as React from 'react'
import { storageService } from '@/services/storageService'
import type { PlaybackPreferences, StoredAppState } from '@/types/preferences'
import type { PresentationConfig, PresentationSlide, TransitionType } from '@/types/presentation'

interface AppStateContextValue {
  state: StoredAppState
  presentation: PresentationConfig
  setLastAtmosphere: (id: string) => void
  toggleFavorite: (sceneId: string) => void
  toggleSelectedScene: (sceneId: string) => void
  clearSelectedScenes: () => void
  updatePreferences: (patch: Partial<PlaybackPreferences>) => void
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

const AppStateContext = React.createContext<AppStateContextValue | null>(null)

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

  const addSlideToPresentation = React.useCallback(
    (sceneId: string): boolean => {
      let added = false
      setPresentation((prev) => {
        if (prev.slides.length >= 10) return prev
        added = true
        const newSlide: PresentationSlide = {
          instanceId: `${sceneId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sceneId,
          durationSeconds: 12,
          transition: 'crossfade',
        }
        return { ...prev, slides: [...prev.slides, newSlide] }
      })
      return added
    },
    [],
  )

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
        const slides: PresentationSlide[] = state.selectedSceneIds.slice(0, 10).map((sceneId, i) => ({
          instanceId: `${sceneId}-${Date.now()}-${i}`,
          sceneId,
          durationSeconds: 12,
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

export function useAppState() {
  const ctx = React.useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider')
  return ctx
}
