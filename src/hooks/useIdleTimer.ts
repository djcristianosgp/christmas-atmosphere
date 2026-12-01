import * as React from 'react'

export function useIdleTimer(timeoutMs: number, enabled = true) {
  const [isIdleState, setIsIdleState] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)

  const resetTimer = React.useCallback(() => {
    setIsIdleState(false)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (!enabled) return
    timerRef.current = window.setTimeout(() => {
      setIsIdleState(true)
    }, timeoutMs)
  }, [timeoutMs, enabled])

  React.useEffect(() => {
    if (!enabled) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
      return
    }

    timerRef.current = window.setTimeout(() => {
      setIsIdleState(true)
    }, timeoutMs)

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
        timerRef.current = null
      }
      for (const ev of events) {
        window.removeEventListener(ev, handleActivity)
      }
    }
  }, [enabled, timeoutMs, resetTimer])

  return { isIdle: enabled ? isIdleState : false, wakeUp: resetTimer }
}
