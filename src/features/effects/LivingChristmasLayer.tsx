import * as React from 'react'
import { resolveContextualEffects } from './livingEffectsResolver'
import { renderLivingChristmasEffects } from './renderLivingEffects'
import type { QualityProfile } from '@/hooks/useDeviceCapabilities'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import type { LivingEffectsPreferences } from '@/types/preferences'
import type { Scene } from '@/types/scene'
import type { ExperienceSpeed } from '@/types/world'

interface LivingChristmasLayerProps {
  scene: Scene
  isPlaying: boolean
  preferences: LivingEffectsPreferences
  quality: QualityProfile
  experienceSpeed?: ExperienceSpeed
}

const SPEED_MULTIPLIER: Record<ExperienceSpeed, number> = {
  slow: 0.72,
  balanced: 1,
  dynamic: 1.25,
}

export function LivingChristmasLayer({
  scene,
  isPlaying,
  preferences,
  quality,
  experienceSpeed = 'balanced',
}: LivingChristmasLayerProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const elapsedRef = React.useRef(0)
  const lastFrameRef = React.useRef<number | null>(null)
  const lastDrawRef = React.useRef<number>(0)

  const resolved = React.useMemo(
    () => resolveContextualEffects(scene, preferences, quality),
    [scene, preferences, quality],
  )

  const world = React.useMemo(
    () => mediaCatalogService.getWorldById(scene.worldId),
    [scene.worldId],
  )

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, quality.dprCap)
      const width = parent.clientWidth
      const height = parent.clientHeight
      if (width === 0 || height === 0) return
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const observer = new ResizeObserver(resize)
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement)
    }

    const speedFactor = SPEED_MULTIPLIER[experienceSpeed]

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now
      }
      const dt = (now - lastFrameRef.current) / 1000
      lastFrameRef.current = now

      if (isPlaying) {
        elapsedRef.current += Math.min(dt, 0.1) * speedFactor
      }

      if (now - lastDrawRef.current >= quality.frameIntervalMs) {
        lastDrawRef.current = now
        const dpr = Math.min(window.devicePixelRatio || 1, quality.dprCap)
        const cssW = canvas.width / dpr
        const cssH = canvas.height / dpr
        if (cssW > 0 && cssH > 0) {
          renderLivingChristmasEffects(ctx, cssW, cssH, elapsedRef.current, resolved, quality)
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [isPlaying, quality, resolved, experienceSpeed])

  const grade = world?.visualGrade

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle World Color Grading & Cinematic Vignette */}
      {grade && (
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${grade.glowColor} 0%, ${grade.tintColor} 52%, rgba(5, 9, 18, ${grade.vignetteOpacity}) 100%)`,
          }}
        />
      )}

      {/* Living Christmas Contextual Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  )
}
