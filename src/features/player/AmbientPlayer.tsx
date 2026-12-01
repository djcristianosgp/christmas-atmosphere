import {
  AlertTriangle,
  Loader2,
  Maximize,
  Minimize,
  Pause,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react'
import * as React from 'react'
import { PlayerSettingsDialog } from './PlayerSettingsDialog'
import { SceneRenderer } from './SceneRenderer'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { useAppState } from '@/hooks/useAppState'
import { useFullscreen } from '@/hooks/useFullscreen'
import { useIdleTimer } from '@/hooks/useIdleTimer'
import { useNetworkStatus } from '@/hooks/useNetworkStatus'
import { cn } from '@/lib/utils'
import type { TransitionType } from '@/types/presentation'
import type { Scene } from '@/types/scene'
import { buildNonRepeatingQueue } from '@/utils/shuffleQueue'

export interface AmbientPlayItem {
  scene: Scene
  durationOverrideSeconds?: number
  transitionOverride?: TransitionType
}

interface AmbientPlayerProps {
  title: string
  items: AmbientPlayItem[]
  isPresentation?: boolean
  loop?: boolean
  autoEnterFullscreen?: boolean
  onExit: () => void
}

export function AmbientPlayer({
  title,
  items,
  isPresentation = false,
  loop = true,
  autoEnterFullscreen = false,
  onExit,
}: AmbientPlayerProps) {
  const { state, updatePreferences } = useAppState()
  const { preferences } = state
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const { isFullscreen, enterFullscreen, exitFullscreen, toggleFullscreen } =
    useFullscreen(containerRef)
  const isOnline = useNetworkStatus()

  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const { isIdle, wakeUp } = useIdleTimer(
    preferences.inactivityTimeoutMs,
    !settingsOpen,
  )

  const [queue, setQueue] = React.useState<number[]>(() => {
    const indices = items.map((_, i) => i)
    if (isPresentation || !preferences.shuffle) return indices
    const ids = items.map((item) => item.scene.id)
    const shuffledIds = buildNonRepeatingQueue(ids)
    return shuffledIds
      .map((id) => items.findIndex((item) => item.scene.id === id))
      .filter((idx) => idx >= 0)
  })

  const [cursor, setCursor] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(true)
  const [isLoading, setIsLoading] = React.useState(true)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [isTransitioning, setIsTransitioning] = React.useState(false)

  // Rebuild queue if items change
  React.useEffect(() => {
    const indices = items.map((_, i) => i)
    if (isPresentation || !preferences.shuffle) {
      setQueue(indices)
    } else {
      const ids = items.map((item) => item.scene.id)
      const shuffledIds = buildNonRepeatingQueue(ids)
      setQueue(
        shuffledIds
          .map((id) => items.findIndex((item) => item.scene.id === id))
          .filter((idx) => idx >= 0),
      )
    }
    setCursor(0)
  }, [items, isPresentation, preferences.shuffle])

  // Attempt fullscreen on mount if requested from user click
  React.useEffect(() => {
    if (autoEnterFullscreen) {
      enterFullscreen()
    }
  }, [autoEnterFullscreen, enterFullscreen])

  const currentItemIndex = queue[cursor] ?? 0
  const currentItem = items[currentItemIndex]
  const nextCursor = (cursor + 1) % Math.max(1, queue.length)
  const nextItem = items[queue[nextCursor] ?? 0]

  // Preload ONLY the next scene (never the entire library)
  React.useEffect(() => {
    if (!nextItem || nextItem.scene.id === currentItem?.scene.id) return
    if (nextItem.scene.format === 'scene2d') return
    if (nextItem.scene.format === 'lottie') {
      fetch(nextItem.scene.filePath).catch(() => {})
      return
    }
    const video = document.createElement('video')
    video.preload = 'auto'
    video.muted = true
    video.src = nextItem.scene.filePath
    video.load()
    return () => {
      video.removeAttribute('src')
      video.load()
    }
  }, [nextItem, currentItem?.scene.id])

  const activeTransition: TransitionType =
    currentItem?.transitionOverride ?? preferences.transition

  const advanceScene = React.useCallback(
    (direction: 1 | -1) => {
      if (items.length === 0) return
      setErrorMsg(null)

      const performSwitch = () => {
        if (direction === 1) {
          if (cursor + 1 < queue.length) {
            setCursor(cursor + 1)
          } else if (!loop) {
            setIsPlaying(false)
          } else if (!isPresentation && preferences.shuffle && items.length > 1) {
            const lastId = currentItem?.scene.id
            const shuffledIds = buildNonRepeatingQueue(
              items.map((it) => it.scene.id),
              lastId,
            )
            setQueue(
              shuffledIds
                .map((id) => items.findIndex((item) => item.scene.id === id))
                .filter((idx) => idx >= 0),
            )
            setCursor(0)
          } else {
            setCursor(0)
          }
        } else {
          setCursor((prev) => (prev - 1 + queue.length) % queue.length)
        }
      }

      if (activeTransition === 'none') {
        performSwitch()
        return
      }

      setIsTransitioning(true)
      window.setTimeout(() => {
        performSwitch()
        window.setTimeout(() => {
          setIsTransitioning(false)
        }, 120)
      }, 320)
    },
    [
      items,
      cursor,
      queue.length,
      loop,
      isPresentation,
      preferences.shuffle,
      currentItem?.scene.id,
      activeTransition,
    ],
  )

  const handleNext = React.useCallback(() => advanceScene(1), [advanceScene])
  const handlePrev = React.useCallback(() => advanceScene(-1), [advanceScene])

  // Auto-recover on media error by skipping to next scene
  React.useEffect(() => {
    if (!errorMsg || items.length <= 1) return
    const t = window.setTimeout(() => {
      handleNext()
    }, 2500)
    return () => window.clearTimeout(t)
  }, [errorMsg, items.length, handleNext])

  const handleExit = React.useCallback(async () => {
    await exitFullscreen()
    onExit()
  }, [exitFullscreen, onExit])

  // Keyboard & TV remote navigation
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      wakeUp()
      if (settingsOpen) return

      if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handlePrev()
      } else if (e.key === ' ' || (e.key === 'Enter' && document.activeElement === document.body)) {
        e.preventDefault()
        setIsPlaying((p) => !p)
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFullscreen()
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault()
        updatePreferences({ muted: !preferences.muted })
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        handleExit()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    wakeUp,
    settingsOpen,
    handleNext,
    handlePrev,
    toggleFullscreen,
    updatePreferences,
    preferences.muted,
    handleExit,
  ])

  if (!currentItem) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#101827] p-6 text-center">
        <p className="font-display text-2xl text-[#F5F2EA]">Nenhuma cena disponível para reprodução.</p>
        <Button className="mt-4" onClick={handleExit}>
          Voltar
        </Button>
      </div>
    )
  }

  const transitionClasses =
    activeTransition === 'slide'
      ? isTransitioning
        ? 'opacity-0 translate-x-6'
        : 'opacity-100 translate-x-0'
      : activeTransition === 'none'
        ? ''
        : isTransitioning
          ? 'opacity-0'
          : 'opacity-100'

  const showControls = !isIdle || !isPlaying || settingsOpen || Boolean(errorMsg)

  return (
    <div
      ref={containerRef}
      onMouseMove={wakeUp}
      onClick={wakeUp}
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black select-none',
        !showControls && 'cursor-none',
      )}
    >
      {/* 16:9 Aspect-ratio stage respecting device resolution */}
      <div
        className={cn(
          'relative h-full w-full transition-all duration-500 ease-out',
          transitionClasses,
        )}
      >
        <SceneRenderer
          scene={currentItem.scene}
          isPlaying={isPlaying}
          volume={preferences.volume}
          muted={preferences.muted}
          durationOverrideSeconds={currentItem.durationOverrideSeconds}
          onEnded={handleNext}
          onLoadStart={() => {
            setIsLoading(true)
            setErrorMsg(null)
          }}
          onReady={() => setIsLoading(false)}
          onError={(msg) => {
            setIsLoading(false)
            setErrorMsg(msg)
          }}
        />
      </div>

      {/* Discreet loading indicator */}
      {isLoading && (
        <div className="pointer-events-none absolute right-6 top-6 flex items-center gap-2 rounded-full bg-black/50 px-3.5 py-1.5 text-xs text-[#F5F2EA]/80 backdrop-blur-md">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D9B66F]" />
          Carregando cena...
        </div>
      )}

      {/* Connection loss indicator */}
      {!isOnline && (
        <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-2 rounded-full border border-[#B83232]/50 bg-[#101827]/85 px-4 py-2 text-xs text-[#F5F2EA] backdrop-blur-md">
          <WifiOff className="h-4 w-4 text-[#B83232]" />
          Conexão instável. Tentando manter a reprodução...
        </div>
      )}

      {/* Playback error recovery notice */}
      {errorMsg && (
        <div className="absolute left-1/2 top-8 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-[#B83232]/50 bg-[#101827]/90 px-5 py-3 text-sm text-[#F5F2EA] shadow-2xl backdrop-blur-md">
          <AlertTriangle className="h-5 w-5 text-[#D9B66F]" />
          <span>{errorMsg} Avançando automaticamente...</span>
        </div>
      )}

      {/* Controls Overlay — completely hidden during normal idle playback */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/75 via-transparent to-black/55 p-6 transition-opacity duration-500 sm:p-8',
          showControls ? 'opacity-100' : 'opacity-0',
        )}
      >
        {/* Top Bar */}
        <div className="pointer-events-auto flex items-center justify-between gap-4">
          <div className="rounded-2xl bg-black/45 px-4 py-2.5 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#D9B66F]">
              {title}
            </p>
            <p className="text-sm font-medium text-[#F5F2EA]">
              {currentItem.scene.name}{' '}
              <span className="text-[#F5F2EA]/50">
                ({cursor + 1}/{queue.length})
              </span>
            </p>
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={handleExit}
            aria-label="Sair do Modo Ambiente"
            className="bg-black/50 backdrop-blur-md"
          >
            <X className="h-5 w-5" />
            Sair
          </Button>
        </div>

        {/* Bottom Control Dock — TV-friendly large buttons */}
        <div className="pointer-events-auto mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D9B66F]/25 bg-[#101827]/80 px-5 py-3.5 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={handlePrev}
              aria-label="Cena anterior"
              title="Cena anterior (Seta Esquerda)"
            >
              <SkipBack className="h-6 w-6" />
            </Button>

            <Button
              size="icon-lg"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
              title="Pausar / Reproduzir (Espaço)"
            >
              {isPlaying ? (
                <Pause className="h-6 w-6 fill-current" />
              ) : (
                <Play className="h-6 w-6 fill-current" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon-lg"
              onClick={handleNext}
              aria-label="Próxima cena"
              title="Próxima cena (Seta Direita)"
            >
              <SkipForward className="h-6 w-6" />
            </Button>
          </div>

          {/* Volume (unlocked explicitly by user interaction) */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => updatePreferences({ muted: !preferences.muted })}
              aria-label={preferences.muted ? 'Ativar áudio' : 'Silenciar áudio'}
              title={preferences.muted ? 'Ativar áudio (M)' : 'Silenciar (M)'}
            >
              {preferences.muted || preferences.volume === 0 ? (
                <VolumeX className="h-5 w-5 text-[#F5F2EA]/70" />
              ) : (
                <Volume2 className="h-5 w-5 text-[#D9B66F]" />
              )}
            </Button>
            <div className="hidden w-24 sm:block">
              <Slider
                value={preferences.muted ? 0 : preferences.volume}
                onChange={(val) =>
                  updatePreferences({
                    volume: val,
                    muted: val === 0,
                  })
                }
                aria-label="Volume"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={() => setSettingsOpen(true)}
              aria-label="Configurações"
              title="Configurações"
            >
              <Settings className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
              title="Tela cheia (F)"
            >
              {isFullscreen ? (
                <Minimize className="h-5 w-5" />
              ) : (
                <Maximize className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <PlayerSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        preferences={preferences}
        onUpdate={updatePreferences}
      />
    </div>
  )
}
