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
  Sparkles,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react'
import * as React from 'react'
import { ChristmasImmersiveQuickPanel } from './ChristmasImmersiveQuickPanel'
import { PlayerSettingsDialog } from './PlayerSettingsDialog'
import { SceneRenderer } from './SceneRenderer'
import { WorldPortalTransition } from './WorldPortalTransition'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { LivingChristmasLayer } from '@/features/effects/LivingChristmasLayer'
import { useAmbientAudio } from '@/hooks/useAmbientAudio'
import { useAppState } from '@/hooks/useAppState'
import { useQualityProfile } from '@/hooks/useDeviceCapabilities'
import { useFullscreen } from '@/hooks/useFullscreen'
import { useIdleTimer } from '@/hooks/useIdleTimer'
import { useNetworkStatus } from '@/hooks/useNetworkStatus'
import { cn } from '@/lib/utils'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import type { TransitionType } from '@/types/presentation'
import type { Scene } from '@/types/scene'
import type { ChristmasWorld, WorldId } from '@/types/world'
import { buildNonRepeatingQueue } from '@/utils/shuffleQueue'

export interface AmbientPlayItem {
  scene: Scene
  durationOverrideSeconds?: number
  transitionOverride?: TransitionType
}

interface AmbientPlayerProps {
  title: string
  items: AmbientPlayItem[]
  activeWorldId?: WorldId
  isPresentation?: boolean
  loop?: boolean
  autoEnterFullscreen?: boolean
  onSwitchWorld?: (worldId: WorldId) => void
  onExit: () => void
}

function createInitialQueue(
  items: AmbientPlayItem[],
  isPresentation: boolean,
  shuffle: boolean,
): number[] {
  const indices = items.map((_, i) => i)
  if (isPresentation || !shuffle) return indices
  const ids = items.map((item) => item.scene.id)
  const shuffledIds = buildNonRepeatingQueue(ids)
  return shuffledIds
    .map((id) => items.findIndex((item) => item.scene.id === id))
    .filter((idx) => idx >= 0)
}

export function AmbientPlayer({
  title,
  items,
  activeWorldId,
  isPresentation = false,
  loop = true,
  autoEnterFullscreen = false,
  onSwitchWorld,
  onExit,
}: AmbientPlayerProps) {
  const {
    state,
    updatePreferences,
    updateLivingEffects,
    toggleLivingEffect,
    updateSoundscape,
    updateSoundLayerVolume,
  } = useAppState()
  const { preferences } = state
  const quality = useQualityProfile(preferences.qualityTier)

  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const { isFullscreen, enterFullscreen, exitFullscreen, toggleFullscreen } =
    useFullscreen(containerRef)
  const isOnline = useNetworkStatus()

  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [quickPanelOpen, setQuickPanelOpen] = React.useState(false)
  const overlayPinned = settingsOpen || quickPanelOpen

  const { isIdle, wakeUp } = useIdleTimer(
    preferences.inactivityTimeoutMs,
    !overlayPinned,
  )

  const itemsSignature = React.useMemo(
    () => `${isPresentation}-${preferences.shuffle}-${items.map((it) => it.scene.id).join(',')}`,
    [items, isPresentation, preferences.shuffle],
  )

  const [queueBundle, setQueueBundle] = React.useState(() => ({
    signature: itemsSignature,
    queue: createInitialQueue(items, isPresentation, preferences.shuffle),
    cursor: 0,
  }))

  // Derive fresh queue when items or shuffle change without synchronous setState in effect
  const effectiveBundle =
    queueBundle.signature === itemsSignature
      ? queueBundle
      : {
          signature: itemsSignature,
          queue: createInitialQueue(items, isPresentation, preferences.shuffle),
          cursor: 0,
        }

  const { queue, cursor } = effectiveBundle

  const [isPlaying, setIsPlaying] = React.useState(true)
  const [isLoading, setIsLoading] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  // Dual-buffer crossfade & World Passage state
  const [outgoingItem, setOutgoingItem] = React.useState<AmbientPlayItem | null>(null)
  const [incomingEntered, setIncomingEntered] = React.useState(true)
  const [portalWorld, setPortalWorld] = React.useState<ChristmasWorld | null>(null)
  const [portalActive, setPortalActive] = React.useState(false)
  const transitionTimersRef = React.useRef<number[]>([])

  const clearTransitionTimers = React.useCallback(() => {
    for (const id of transitionTimersRef.current) {
      window.clearTimeout(id)
    }
    transitionTimersRef.current = []
  }, [])

  React.useEffect(() => {
    return () => clearTransitionTimers()
  }, [clearTransitionTimers])

  // Attempt fullscreen on mount when initiated by user click
  React.useEffect(() => {
    if (autoEnterFullscreen) {
      enterFullscreen()
    }
  }, [autoEnterFullscreen, enterFullscreen])

  const currentItemIndex = queue[cursor] ?? 0
  const currentItem = items[currentItemIndex]
  const nextCursor = (cursor + 1) % Math.max(1, queue.length)
  const nextItem = items[queue[nextCursor] ?? 0]

  const currentWorld = React.useMemo(
    () => mediaCatalogService.getWorldById(activeWorldId ?? currentItem?.scene.worldId),
    [activeWorldId, currentItem?.scene.worldId],
  )

  // Layered Web Audio ambient soundscape synchronized with current scene & world
  const { unlockAudio } = useAmbientAudio({
    isPlaying,
    muted: preferences.muted,
    masterVolume: preferences.volume,
    soundscape: preferences.soundscape,
    cue: currentItem?.scene.ambientAudio ?? currentWorld?.defaultAudioCue,
    crossfadeDurationMs: preferences.transitionDurationMs,
  })

  // Intelligent preload of ONLY the next scene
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

  const activeTransition: TransitionType = quality.prefersReducedMotion
    ? 'crossfade'
    : (currentItem?.transitionOverride ?? preferences.transition)

  const transitionMs = quality.prefersReducedMotion
    ? Math.min(700, preferences.transitionDurationMs)
    : preferences.transitionDurationMs

  const performWorldSwitch = React.useCallback(
    (targetWorldId: WorldId) => {
      if (!onSwitchWorld) return
      const destWorld = mediaCatalogService.getWorldById(targetWorldId)
      if (!destWorld || destWorld.id === currentWorld?.id) return

      clearTransitionTimers()
      setPortalWorld(destWorld)
      setPortalActive(true)

      const tSwitch = window.setTimeout(() => {
        onSwitchWorld(targetWorldId)
      }, 650)

      const tHide = window.setTimeout(() => {
        setPortalActive(false)
      }, 1550)

      const tClean = window.setTimeout(() => {
        setPortalWorld(null)
      }, 2300)

      transitionTimersRef.current.push(tSwitch, tHide, tClean)
    },
    [onSwitchWorld, currentWorld?.id, clearTransitionTimers],
  )

  const advanceScene = React.useCallback(
    (direction: 1 | -1) => {
      if (items.length === 0 || !currentItem) return
      setErrorMsg(null)
      clearTransitionTimers()

      let nextQueue = queue
      let targetCursor = cursor

      if (direction === 1) {
        if (cursor + 1 < queue.length) {
          targetCursor = cursor + 1
        } else if (!loop) {
          setIsPlaying(false)
          return
        } else if (!isPresentation && preferences.shuffle && items.length > 1) {
          const lastId = currentItem.scene.id
          const shuffledIds = buildNonRepeatingQueue(
            items.map((it) => it.scene.id),
            lastId,
          )
          nextQueue = shuffledIds
            .map((id) => items.findIndex((item) => item.scene.id === id))
            .filter((idx) => idx >= 0)
          targetCursor = 0
        } else {
          targetCursor = 0
        }
      } else {
        targetCursor = (cursor - 1 + queue.length) % queue.length
      }

      const incoming = items[nextQueue[targetCursor] ?? 0]
      const crossWorld =
        incoming &&
        incoming.scene.worldId &&
        currentItem.scene.worldId &&
        incoming.scene.worldId !== currentItem.scene.worldId

      if (activeTransition === 'none' && !crossWorld) {
        setOutgoingItem(null)
        setIncomingEntered(true)
        setQueueBundle({
          signature: itemsSignature,
          queue: nextQueue,
          cursor: targetCursor,
        })
        return
      }

      // Trigger special World Passage portal if crossing between Christmas Worlds
      if (crossWorld) {
        const destWorld = mediaCatalogService.getWorldById(incoming.scene.worldId)
        if (destWorld) {
          setPortalWorld(destWorld)
          setPortalActive(true)
          const tPortalOut = window.setTimeout(() => setPortalActive(false), 1350)
          const tPortalClean = window.setTimeout(() => setPortalWorld(null), 2100)
          transitionTimersRef.current.push(tPortalOut, tPortalClean)
        }
      }

      // Dual-buffer seamless transition: keep outgoing scene visible underneath!
      setOutgoingItem(currentItem)
      setIncomingEntered(false)
      setQueueBundle({
        signature: itemsSignature,
        queue: nextQueue,
        cursor: targetCursor,
      })

      const tEnter = window.setTimeout(() => {
        setIncomingEntered(true)
      }, 35)

      const tCleanup = window.setTimeout(() => {
        setOutgoingItem(null)
      }, transitionMs + 120)

      transitionTimersRef.current.push(tEnter, tCleanup)
    },
    [
      items,
      currentItem,
      clearTransitionTimers,
      queue,
      cursor,
      loop,
      isPresentation,
      preferences.shuffle,
      activeTransition,
      itemsSignature,
      transitionMs,
    ],
  )

  const handleNext = React.useCallback(() => advanceScene(1), [advanceScene])
  const handlePrev = React.useCallback(() => advanceScene(-1), [advanceScene])

  // Auto-recover on media error by skipping smoothly to next scene
  React.useEffect(() => {
    if (!errorMsg || items.length <= 1) return
    const t = window.setTimeout(() => {
      handleNext()
    }, 2200)
    return () => window.clearTimeout(t)
  }, [errorMsg, items.length, handleNext])

  const handleToggleMute = React.useCallback(() => {
    unlockAudio()
    updatePreferences({ muted: !preferences.muted })
  }, [unlockAudio, updatePreferences, preferences.muted])

  const handleExit = React.useCallback(async () => {
    await exitFullscreen()
    onExit()
  }, [exitFullscreen, onExit])

  // Complete Keyboard & Smart TV Remote Control Navigation
  React.useEffect(() => {
    const worlds = mediaCatalogService.getWorlds()
    const onKeyDown = (e: KeyboardEvent) => {
      wakeUp()
      if (settingsOpen) return

      if (e.key === 'Escape') {
        if (quickPanelOpen) {
          e.preventDefault()
          setQuickPanelOpen(false)
          return
        }
        if (!document.fullscreenElement) {
          handleExit()
        }
        return
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handlePrev()
      } else if (
        e.key === ' ' ||
        (e.key === 'Enter' && document.activeElement === document.body)
      ) {
        e.preventDefault()
        setIsPlaying((p) => !p)
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFullscreen()
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault()
        handleToggleMute()
      } else if (e.key.toLowerCase() === 'i') {
        e.preventDefault()
        setQuickPanelOpen((v) => !v)
      } else if (onSwitchWorld && ['1', '2', '3', '4'].includes(e.key)) {
        const target = worlds[Number(e.key) - 1]
        if (target) {
          e.preventDefault()
          performWorldSwitch(target.id)
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    wakeUp,
    settingsOpen,
    quickPanelOpen,
    handleNext,
    handlePrev,
    toggleFullscreen,
    handleToggleMute,
    handleExit,
    onSwitchWorld,
    performWorldSwitch,
  ])

  if (!currentItem) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1220] p-6 text-center">
        <p className="font-display text-2xl text-[#F5F2EA]">
          Nenhuma cena disponível para reprodução.
        </p>
        <Button className="mt-4" onClick={handleExit}>
          Voltar
        </Button>
      </div>
    )
  }

  const effectiveDurationOverride =
    currentItem.durationOverrideSeconds ??
    (preferences.sceneDurationSeconds > 0
      ? preferences.sceneDurationSeconds
      : (currentItem.scene.recommendedDuration ??
        currentWorld?.recommendedSceneDurationSeconds))

  const incomingStyle: React.CSSProperties = {
    transitionDuration: `${transitionMs}ms`,
  }

  const incomingTransitionClass =
    activeTransition === 'slide'
      ? incomingEntered
        ? 'opacity-100 translate-x-0'
        : 'opacity-0 translate-x-8'
      : activeTransition === 'fade'
        ? incomingEntered
          ? 'opacity-100'
          : 'opacity-0'
        : incomingEntered
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-[1.015]'

  const showControls =
    !isIdle || !isPlaying || settingsOpen || quickPanelOpen || Boolean(errorMsg)

  return (
    <div
      ref={containerRef}
      onMouseMove={wakeUp}
      onClick={() => {
        wakeUp()
        if (quickPanelOpen) setQuickPanelOpen(false)
      }}
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#070B14] select-none',
        !showControls && 'cursor-none',
      )}
    >
      {/* Outgoing Scene Buffer (prevents black flashes during crossfade) */}
      {outgoingItem && activeTransition !== 'fade' && (
        <div className="pointer-events-none absolute inset-0 z-0 h-full w-full">
          <SceneRenderer
            scene={outgoingItem.scene}
            isPlaying={isPlaying}
            volume={0}
            muted={true}
            quality={quality}
            experienceSpeed={preferences.experienceSpeed}
            enableTimer={false}
            onEnded={() => {}}
          />
        </div>
      )}

      {/* Active Incoming Scene Buffer */}
      <div
        style={incomingStyle}
        className={cn(
          'relative z-10 h-full w-full transition-all ease-in-out will-change-[opacity,transform]',
          incomingTransitionClass,
        )}
      >
        <SceneRenderer
          scene={currentItem.scene}
          isPlaying={isPlaying}
          volume={preferences.volume}
          muted={preferences.muted}
          durationOverrideSeconds={effectiveDurationOverride}
          quality={quality}
          experienceSpeed={preferences.experienceSpeed}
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

      {/* Contextual Living Christmas Effects & World Color Grading */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <LivingChristmasLayer
          scene={currentItem.scene}
          isPlaying={isPlaying}
          preferences={preferences.livingEffects}
          quality={quality}
          experienceSpeed={preferences.experienceSpeed}
        />
      </div>

      {/* Special Portal Passage when crossing Christmas Worlds */}
      <WorldPortalTransition
        destinationWorld={portalWorld}
        active={portalActive}
        prefersReducedMotion={quality.prefersReducedMotion}
      />

      {/* Discreet Loading Indicator */}
      {isLoading && (
        <div className="pointer-events-none absolute right-6 top-6 z-30 flex items-center gap-2 rounded-full bg-black/50 px-3.5 py-1.5 text-xs text-[#F5F2EA]/80 backdrop-blur-md">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#D9B66F]" />
          Preparando ambiente...
        </div>
      )}

      {/* Offline resilience indicator */}
      {!isOnline && (
        <div className="pointer-events-none absolute left-6 top-6 z-30 flex items-center gap-2 rounded-full border border-[#B83232]/50 bg-[#101827]/85 px-4 py-2 text-xs text-[#F5F2EA] backdrop-blur-md">
          <WifiOff className="h-4 w-4 text-[#B83232]" />
          Modo offline ativo • Reprodução contínua preservada
        </div>
      )}

      {/* Playback error auto-recovery notice */}
      {errorMsg && (
        <div className="absolute left-1/2 top-8 z-30 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-[#B83232]/50 bg-[#101827]/90 px-5 py-3 text-sm text-[#F5F2EA] shadow-2xl backdrop-blur-md">
          <AlertTriangle className="h-5 w-5 text-[#D9B66F]" />
          <span>{errorMsg} Avançando suavemente...</span>
        </div>
      )}

      {/* Discreet Controls Overlay — 100% invisible when idle */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 z-30 flex flex-col justify-between bg-gradient-to-t from-black/75 via-transparent to-black/50 p-5 transition-opacity duration-500 sm:p-8',
          showControls ? 'opacity-100' : 'opacity-0',
        )}
      >
        {/* Top Header */}
        <div className="pointer-events-auto flex items-center justify-between gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#0B1220]/65 px-4 py-2.5 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B66F]">
              <Sparkles className="h-3 w-3" />
              <span>{currentWorld ? `${currentWorld.numberLabel} • ${currentWorld.titleEn}` : title}</span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-[#F5F2EA]">
              {currentItem.scene.name}{' '}
              <span className="text-[#F5F2EA]/50">
                ({cursor + 1}/{queue.length})
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {preferences.muted && (
              <Button
                size="default"
                onClick={(e) => {
                  e.stopPropagation()
                  handleToggleMute()
                }}
                className="shadow-xl"
              >
                <Volume2 className="h-4 w-4" />
                Ativar Som Ambiente
              </Button>
            )}

            <Button
              variant="outline"
              size="default"
              onClick={(e) => {
                e.stopPropagation()
                handleExit()
              }}
              aria-label="Sair da experiência"
              className="bg-[#0B1220]/65 backdrop-blur-xl"
            >
              <X className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>

        {/* Bottom TV / Projector Dock */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D9B66F]/25 bg-[#0B1220]/80 px-5 py-3 shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={handlePrev}
              aria-label="Cena anterior"
              title="Cena anterior (←)"
            >
              <SkipBack className="h-5 w-5" />
            </Button>

            <Button
              size="icon-lg"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
              title="Pausar / Reproduzir (Espaço)"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon-lg"
              onClick={handleNext}
              aria-label="Próxima cena"
              title="Próxima cena (→)"
            >
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>

          {/* Master Audio Control */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleMute}
              aria-label={preferences.muted ? 'Ativar som ambiente' : 'Silenciar som'}
              title={preferences.muted ? 'Ativar som (M)' : 'Silenciar (M)'}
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
                onChange={(val) => {
                  unlockAudio()
                  updatePreferences({
                    volume: val,
                    muted: val === 0,
                  })
                }}
                aria-label="Volume Geral"
              />
            </div>
          </div>

          {/* Christmas Immersive Quick Controls & Fullscreen */}
          <div className="flex items-center gap-2">
            <Button
              variant={quickPanelOpen ? 'default' : 'pine'}
              size="default"
              onClick={() => setQuickPanelOpen((v) => !v)}
              aria-label="Painel Christmas Immersive"
              title="Ajustes rápidos de Neve, Magia, Áudio e Universos (Tecla I)"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Christmas Immersive</span>
            </Button>

            <Button
              variant="ghost"
              size="icon-lg"
              onClick={() => {
                setQuickPanelOpen(false)
                setSettingsOpen(true)
              }}
              aria-label="Configurações completas"
              title="Configurações completas"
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

      {/* Christmas Immersive Quick HUD */}
      <ChristmasImmersiveQuickPanel
        open={quickPanelOpen}
        onClose={() => setQuickPanelOpen(false)}
        onOpenFullSettings={() => {
          setQuickPanelOpen(false)
          setSettingsOpen(true)
        }}
        currentScene={currentItem.scene}
        activeWorldId={currentWorld?.id}
        onSelectWorld={onSwitchWorld ? performWorldSwitch : undefined}
        preferences={preferences}
        onUpdatePreferences={updatePreferences}
        onUpdateLivingEffects={updateLivingEffects}
        onUpdateSoundscape={updateSoundscape}
        onUpdateSoundLayer={updateSoundLayerVolume}
        onUnlockAudio={unlockAudio}
      />

      <PlayerSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        preferences={preferences}
        onUpdate={updatePreferences}
        onToggleEffect={toggleLivingEffect}
      />
    </div>
  )
}
