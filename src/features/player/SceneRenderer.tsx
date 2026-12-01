import lottie, { type AnimationItem } from 'lottie-web'
import * as React from 'react'
import { InteractiveSceneCanvas } from './scenes2d/InteractiveSceneCanvas'
import type { Scene } from '@/types/scene'

interface SceneRendererProps {
  scene: Scene
  isPlaying: boolean
  volume: number
  muted: boolean
  durationOverrideSeconds?: number
  onEnded: () => void
  onLoadStart?: () => void
  onReady?: () => void
  onError?: (errorMessage: string) => void
}

export function SceneRenderer({
  scene,
  isPlaying,
  volume,
  muted,
  durationOverrideSeconds,
  onEnded,
  onLoadStart,
  onReady,
  onError,
}: SceneRendererProps) {
  const videoRef = React.useRef<HTMLVideoElement | null>(null)
  const lottieContainerRef = React.useRef<HTMLDivElement | null>(null)
  const lottieInstanceRef = React.useRef<AnimationItem | null>(null)
  const timerRef = React.useRef<number | null>(null)

  // Optional duration override (used in Presentation mode or short demo loops)
  React.useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (!isPlaying) return

    const targetDuration =
      durationOverrideSeconds ??
      (scene.format === 'lottie' || scene.format === 'scene2d'
        ? scene.durationSeconds
        : undefined)
    if (targetDuration && targetDuration > 0) {
      timerRef.current = window.setTimeout(() => {
        onEnded()
      }, targetDuration * 1000)
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [scene.id, scene.format, scene.durationSeconds, durationOverrideSeconds, isPlaying, onEnded])

  // Video playback synchronization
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
          // If unmuted autoplay was blocked by browser, fallback to muted playback
          if (!video.muted) {
            video.muted = true
            video.play().catch(() => {
              onError?.('Não foi possível iniciar a reprodução automática.')
            })
          }
        })
      }
    } else {
      video.pause()
    }
  }, [isPlaying, scene.id, scene.format, onError])

  // Lottie animation lifecycle
  React.useEffect(() => {
    if (scene.format !== 'lottie') return
    const container = lottieContainerRef.current
    if (!container) return

    let cancelled = false
    onLoadStart?.()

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
          autoplay: isPlaying,
          animationData,
        })
        lottieInstanceRef.current = anim
        onReady?.()
      })
      .catch(() => {
        if (!cancelled) {
          onError?.(`Falha ao carregar animação Lottie: ${scene.name}`)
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
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101827]">
        <InteractiveSceneCanvas
          sceneId={scene.id}
          isPlaying={isPlaying}
          onReady={onReady}
        />
      </div>
    )
  }

  if (scene.format === 'lottie') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#101827]">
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
      loop={Boolean(durationOverrideSeconds)}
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
