import * as React from 'react'
import { AmbientBackdrop } from '@/components/layout/AmbientBackdrop'
import { type AppRoute, Navbar } from '@/components/layout/Navbar'
import { AppStateProvider } from '@/components/providers/AppStateProvider'
import { AmbientPlayer, type AmbientPlayItem } from '@/features/player/AmbientPlayer'
import { useAppState } from '@/hooks/useAppState'
import { HomePage } from '@/pages/HomePage'
import { LibraryPage } from '@/pages/LibraryPage'
import { PresentationsPage } from '@/pages/PresentationsPage'
import { sharedAmbientAudioEngine } from '@/services/ambientAudioEngine'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import type { Scene } from '@/types/scene'
import type { WorldId } from '@/types/world'

interface ActivePlaybackSession {
  title: string
  items: AmbientPlayItem[]
  activeWorldId?: WorldId
  isPresentation: boolean
  loop: boolean
}

function AppShell() {
  const { state, setLastAtmosphere, updatePreferences } = useAppState()
  const [route, setRoute] = React.useState<AppRoute>('home')
  const [previousRoute, setPreviousRoute] = React.useState<Exclude<AppRoute, 'player'>>('home')
  const [session, setSession] = React.useState<ActivePlaybackSession | null>(null)

  const launchPlayer = (newSession: ActivePlaybackSession) => {
    if (route !== 'player') {
      setPreviousRoute(route)
    }
    setSession(newSession)
    setRoute('player')
  }

  const handleStartAtmosphere = (atmosphereOrWorldId: string, withSound = false) => {
    if (withSound) {
      sharedAmbientAudioEngine.unlockFromUserGesture()
      updatePreferences({ muted: false })
    }

    const atmosphere = mediaCatalogService.getAtmosphereById(atmosphereOrWorldId)
    const scenes = mediaCatalogService.getAtmosphereScenes(atmosphereOrWorldId)
    const canonicalAtmId = atmosphere?.id ?? atmosphereOrWorldId
    setLastAtmosphere(canonicalAtmId)

    launchPlayer({
      title: atmosphere?.name ?? 'Christmas Immersive',
      items: scenes.map((scene) => ({ scene })),
      activeWorldId: atmosphere?.worldId,
      isPresentation: false,
      loop: true,
    })
  }

  const handleSwitchWorldInsidePlayer = React.useCallback(
    (targetWorldId: WorldId) => {
      const atmosphere = mediaCatalogService.getAtmosphereById(targetWorldId)
      const scenes = mediaCatalogService.getAtmosphereScenes(targetWorldId)
      if (atmosphere) {
        setLastAtmosphere(atmosphere.id)
      }
      setSession({
        title: atmosphere?.name ?? 'Christmas Immersive',
        items: scenes.map((scene) => ({ scene })),
        activeWorldId: targetWorldId,
        isPresentation: false,
        loop: true,
      })
    },
    [setLastAtmosphere],
  )

  const handleQuickStartImmersive = () => {
    const targetId =
      state.lastAtmosphereId ??
      mediaCatalogService.getAtmospheres()[0]?.id ??
      'natal-aconchegante'
    handleStartAtmosphere(targetId, false)
  }

  const handlePlayScenes = (scenes: Scene[], title: string) => {
    launchPlayer({
      title,
      items: scenes.map((scene) => ({ scene })),
      isPresentation: false,
      loop: true,
    })
  }

  const handlePlayPresentation = (
    items: AmbientPlayItem[],
    title: string,
    loop: boolean,
  ) => {
    launchPlayer({
      title,
      items,
      isPresentation: true,
      loop,
    })
  }

  const handleExitPlayer = () => {
    setSession(null)
    setRoute(previousRoute)
  }

  return (
    <div className="min-h-screen text-[#F5F2EA]">
      <AmbientBackdrop />

      {route !== 'player' && (
        <Navbar
          currentRoute={route}
          onNavigate={setRoute}
          tvMode={state.preferences.tvMode}
          onToggleTvMode={() => updatePreferences({ tvMode: !state.preferences.tvMode })}
          onQuickStartAmbient={handleQuickStartImmersive}
        />
      )}

      {route === 'home' && (
        <HomePage
          onStartAtmosphere={handleStartAtmosphere}
          onNavigateLibrary={() => setRoute('library')}
          onNavigatePresentations={() => setRoute('presentations')}
        />
      )}

      {route === 'library' && (
        <LibraryPage
          onPlayScenes={handlePlayScenes}
          onSendToPresentation={() => setRoute('presentations')}
        />
      )}

      {route === 'presentations' && (
        <PresentationsPage onPlayPresentation={handlePlayPresentation} />
      )}

      {route === 'player' && session && (
        <AmbientPlayer
          title={session.title}
          items={session.items}
          activeWorldId={session.activeWorldId}
          isPresentation={session.isPresentation}
          loop={session.loop}
          autoEnterFullscreen={true}
          onSwitchWorld={session.isPresentation ? undefined : handleSwitchWorldInsidePlayer}
          onExit={handleExitPlayer}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  )
}
