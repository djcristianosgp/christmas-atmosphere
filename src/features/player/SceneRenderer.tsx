import lottie, { type AnimationItem } from 'lottie-web'
import * as React from 'react'
import { InteractiveSceneCanvas } from './scenes2d/InteractiveSceneCanvas'
import type { QualityProfile } from '@/hooks/useDeviceCapabilities'
import type { Scene } from '@/types/scene'
import type { ExperienceSpeed } from '@/types/world'

interface SceneRendererProps {
  scene: Scene
  isPlaying: boolean
  volume: number
  muted: boolean
  durationOverrideSeconds?: number
  quality?: QualityProfile
  experienceSpeed?: ExperienceSpeed
  enableTimer?: boolean
  onEnded: () => void
  onLoadStart?: () => void
  onReady?: () => void
  onError?: (errorMessage: string) => void
}

const SPEED_FACTORS: Record<ExperienceSpeed, number> = {
  slow: 0.75,
  balanced: 1,
  dynamic: 1.25,
}

export function SceneRenderer({
  scene,
  isPlaying,
  volume,
  muted,
  durationOverrideSeconds,
  quality,
  experienceSpeed = 'balanced',
  enableTimer = true,
  onEnded,
  onLoadStart,
  onReady,
  onError,
}: SceneRendererProps) {
  const videoRef = React.useRef<HTMLVideoElement | null>(null)
  const lottieContainerRef = React.useRef<HTMLDivElement | null>(null)
  const lottieInstanceRef = React.useRef<AnimationItem | null>(null)
  const timerRef = React.useRef<number | null>(null)
  const isPlayingRef = React.useRef(isPlaying)
  const callbacksRef = React.useRef({ onEnded, onLoadStart, onReady, onError })

  React.useEffect(() => {
    isPlayingRef.current = isPlaying
    callbacksRef.current = { onEnded, onLoadStart, onReady, onError }
  }, [isPlaying, onEnded, onLoadStart, onReady, onError])

  // Scene duration timer (respects experienceSpeed when no explicit slide override is set)
  React.useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (!isPlaying || !enableTimer) return

    const baseDuration =
      durationOverrideSeconds ??
      (scene.format === 'lottie' || scene.format === 'scene2d'
        ? (scene.recommendedDuration ?? scene.durationSeconds)
        : undefined)

    if (baseDuration && baseDuration > 0) {
      const durationFactor =
        durationOverrideSeconds !== undefined
          ? 1
          : experienceSpeed === 'slow'
            ? 1.35
            : experienceSpeed === 'dynamic'
              ? 0.78
              : 1
      timerRef.current = window.setTimeout(() => {
        callbacksRef.current.onEnded()
      }, Math.round(baseDuration * durationFactor * 1000))
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [
    scene.id,
    scene.format,
    scene.durationSeconds,
    scene.recommendedDuration,
    durationOverrideSeconds,
    experienceSpeed,
    isPlaying,
    enableTimer,
  ])

  // Video playback synchronization & strict buffer cleanup on unmount
  React.useEffect(() => {
    if (scene.format === 'lottie' || scene.format === 'scene2d') return
    const video = videoRef.current
    if (!video) return

    video.volume = Math.min(1, Math.max(0, volume))
    video.muted = muted
  }, [volume, muted, scene.format])

  React.useEffect(() => {
    if (scene.format === 'lottie' || scene.format === 'scene2d') return
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (!video.muted) {
            video.muted = true
            video.play().catch(() => {
              callbacksRef.current.onError?.('Não foi possível iniciar a reprodução automática.')
            })
          }
        })
      }
    } else {
      video.pause()
    }
  }, [isPlaying, scene.id, scene.format])

  React.useEffect(() => {
    const video = videoRef.current
    return () => {
      if (video) {
        video.pause()
        video.removeAttribute('src')
        video.load()
      }
    }
  }, [scene.id])

  // Lottie animation lifecycle
  React.useEffect(() => {
    if (scene.format !== 'lottie') return
    const container = lottieContainerRef.current
    if (!container) return

    let cancelled = false
    callbacksRef.current.onLoadStart?.()

    fetch(scene.filePath)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((animationData) => {
        if (cancelled || !lottieContainerRef.current) return
        lottieInstanceRef.current?.destroy()
        const anim = lottie.loadAnimation({
          container: lottieContainerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: isPlayingRef.current,
          animationData,
        })
        lottieInstanceRef.current = anim
        callbacksRef.current.onReady?.()
      })
      .catch(() => {
        if (!cancelled) {
          callbacksRef.current.onError?.(`Falha ao carregar animação Lottie: ${scene.name}`)
        }
      })

    return () => {
      cancelled = true
      lottieInstanceRef.current?.destroy()
      lottieInstanceRef.current = null
    }
  }, [scene.id, scene.filePath, scene.format, scene.name])

  React.useEffect(() => {
    if (scene.format !== 'lottie' || !lottieInstanceRef.current) return
    if (isPlaying) {
      lottieInstanceRef.current.play()
    } else {
      lottieInstanceRef.current.pause()
    }
  }, [isPlaying, scene.format])

  if (scene.format === 'scene2d') {
    const speedFactor = quality?.prefersReducedMotion
      ? 0.2
      : SPEED_FACTORS[experienceSpeed]
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0B1220]">
        <InteractiveSceneCanvas
          sceneId={scene.id}
          isPlaying={isPlaying}
          dprCap={quality?.dprCap ?? 1.75}
          frameIntervalMs={quality?.frameIntervalMs ?? 16}
          speedFactor={speedFactor}
          onReady={onReady}
        />
      </div>
    )
  }

  if (scene.format === 'lottie') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#0B1220]">
        <div ref={lottieContainerRef} className="h-full w-full" />
      </div>
    )
  }

  return (
    <video
      ref={videoRef}
      key={scene.id}
      src={scene.filePath}
      poster={scene.thumbnailPath}
      className="h-full w-full object-cover"
      playsInline
      autoPlay={isPlaying}
      muted={muted}
      loop={Boolean(durationOverrideSeconds || scene.seamlessLoop)}
      preload="auto"
      onLoadStart={onLoadStart}
      onCanPlay={onReady}
      onEnded={() => {
        if (!durationOverrideSeconds) {
          onEnded()
        }
      }}
      onError={() => onError?.(`Erro ao reproduzir cena: ${scene.name}`)}
    />
  )
}
