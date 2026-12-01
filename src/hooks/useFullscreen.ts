import * as React from 'react'

export function useFullscreen(targetRef: React.RefObject<HTMLElement | null>) {
  const [isFullscreen, setIsFullscreen] = React.useState(false)

  React.useEffect(() => {
    const onChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const enterFullscreen = React.useCallback(async () => {
    const el = targetRef.current ?? document.documentElement
    if (!document.fullscreenElement && el.requestFullscreen) {
      try {
        await el.requestFullscreen()
      } catch {
        // Browser may block fullscreen if not triggered by user gesture
      }
    }
  }, [targetRef])

  const exitFullscreen = React.useCallback(async () => {
    if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen()
      } catch {
        // Ignore
      }
    }
  }, [])

  const toggleFullscreen = React.useCallback(async () => {
    if (document.fullscreenElement) {
      await exitFullscreen()
    } else {
      await enterFullscreen()
    }
  }, [enterFullscreen, exitFullscreen])

  return { isFullscreen, enterFullscreen, exitFullscreen, toggleFullscreen }
}
