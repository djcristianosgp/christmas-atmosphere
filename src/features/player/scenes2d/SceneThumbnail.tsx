import * as React from 'react'
import { renderScene2D } from '@/features/player/scenes2d/renderScene2D'

interface SceneThumbnailProps {
  sceneId: string
  className?: string
}

export function SceneThumbnail({ sceneId, className }: SceneThumbnailProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    renderScene2D(sceneId, ctx, canvas.width, canvas.height, 2.2)
  }, [sceneId])

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={360}
      className={className}
      aria-hidden="true"
    />
  )
}
