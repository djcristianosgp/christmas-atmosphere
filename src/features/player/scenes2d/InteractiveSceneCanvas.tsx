import * as React from 'react'
import { renderScene2D } from './renderScene2D'

interface InteractiveSceneCanvasProps {
  sceneId: string
  isPlaying: boolean
  dprCap?: number
  frameIntervalMs?: number
  speedFactor?: number
  onReady?: () => void
}

export function InteractiveSceneCanvas({
  sceneId,
  isPlaying,
  dprCap = 1.75,
  frameIntervalMs = 16,
  speedFactor = 1,
  onReady,
}: InteractiveSceneCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const elapsedRef = React.useRef(0)
  const lastFrameTimeRef = React.useRef<number | null>(null)
  const lastDrawTimeRef = React.useRef<number>(0)
  const onReadyRef = React.useRef(onReady)

  React.useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])

  React.useEffect(() => {
    elapsedRef.current = 0
    lastFrameTimeRef.current = null
    lastDrawTimeRef.current = 0
    onReadyRef.current?.()
  }, [sceneId])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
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

    const renderLoop = (now: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now
      }
      const dt = (now - lastFrameTimeRef.current) / 1000
      lastFrameTimeRef.current = now

      if (isPlaying) {
        elapsedRef.current += Math.min(dt, 0.1) * speedFactor
      }

      if (now - lastDrawTimeRef.current >= frameIntervalMs) {
        lastDrawTimeRef.current = now
        const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
        const cssW = canvas.width / dpr
        const cssH = canvas.height / dpr
        if (cssW > 0 && cssH > 0) {
          renderScene2D(sceneId, ctx, cssW, cssH, elapsedRef.current)
        }
      }

      rafId = window.requestAnimationFrame(renderLoop)
    }

    rafId = window.requestAnimationFrame(renderLoop)

    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [sceneId, isPlaying, dprCap, frameIntervalMs, speedFactor])

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      aria-label={`Cenário animado ${sceneId}`}
    />
  )
}
