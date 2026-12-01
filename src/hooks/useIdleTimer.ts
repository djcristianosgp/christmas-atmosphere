import * as React from 'react'

export function useIdleTimer(timeoutMs: number, enabled = true) {
  const [isIdle, setIsIdle] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)

  const resetTimer = React.useCallback(() => {
    setIsIdle(false)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    if (!enabled) return
    timerRef.current = window.setTimeout(() => {
      setIsIdle(true)
    }, timeoutMs)
  }, [timeoutMs, enabled])

  React.useEffect(() => {
    if (!enabled) {
      setIsIdle(false)
      return
    }

    resetTimer()
    const events: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'keydown',
      'touchstart',
      'pointermove',
    ]
    const handleActivity = () => resetTimer()

    for (const ev of events) {
      window.addEventListener(ev, handleActivity, { passive: true })
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      for (const ev of events) {
        window.removeEventListener(ev, handleActivity)
      }
    }
  }, [enabled, resetTimer])

  return { isIdle, wakeUp: resetTimer }
}
