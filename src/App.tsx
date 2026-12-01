import * as React from 'react'
import { AmbientBackdrop } from '@/components/layout/AmbientBackdrop'
import { type AppRoute, Navbar } from '@/components/layout/Navbar'
import { AmbientPlayer, type AmbientPlayItem } from '@/features/player/AmbientPlayer'
import { AppStateProvider, useAppState } from '@/hooks/useAppState'
import { HomePage } from '@/pages/HomePage'
import { LibraryPage } from '@/pages/LibraryPage'
import { PresentationsPage } from '@/pages/PresentationsPage'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import type { Scene } from '@/types/scene'

interface ActivePlaybackSession {
  title: string
  items: AmbientPlayItem[]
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

  const handleStartAtmosphere = (atmosphereId: string) => {
    const atmosphere = mediaCatalogService.getAtmosphereById(atmosphereId)
    const scenes = mediaCatalogService.getAtmosphereScenes(atmosphereId)
    setLastAtmosphere(atmosphereId)
    launchPlayer({
      title: atmosphere?.name ?? 'Modo Ambiente',
      items: scenes.map((scene) => ({ scene })),
      isPresentation: false,
      loop: true,
    })
  }

  const handleQuickStartAmbient = () => {
    const targetId =
      state.lastAtmosphereId ?? mediaCatalogService.getAtmospheres()[0]?.id ?? 'natal-aconchegante'
    handleStartAtmosphere(targetId)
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
          onQuickStartAmbient={handleQuickStartAmbient}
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
          isPresentation={session.isPresentation}
          loop={session.loop}
          autoEnterFullscreen={true}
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
