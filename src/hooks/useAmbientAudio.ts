import * as React from 'react'
import { sharedAmbientAudioEngine } from '@/services/ambientAudioEngine'
import type { SoundscapePreferences } from '@/types/preferences'
import type { AmbientAudioCue } from '@/types/world'

interface UseAmbientAudioOptions {
  isPlaying: boolean
  muted: boolean
  masterVolume: number
  soundscape: SoundscapePreferences
  cue?: AmbientAudioCue
  crossfadeDurationMs?: number
}

const FALLBACK_CUE: AmbientAudioCue = {
  musicMood: 'cozy-christmas',
  layers: { fireplace: 0.6, wind: 0.25, bells: 0.2, village: 0.15 },
}

export function useAmbientAudio({
  isPlaying,
  muted,
  masterVolume,
  soundscape,
  cue,
  crossfadeDurationMs = 1600,
}: UseAmbientAudioOptions) {
  const [audioUnlocked, setAudioUnlocked] = React.useState(() =>
    sharedAmbientAudioEngine.isUnlocked(),
  )

  const unlockAudio = React.useCallback(async () => {
    const ok = await sharedAmbientAudioEngine.unlockFromUserGesture()
    setAudioUnlocked(ok)
    return ok
  }, [])

  React.useEffect(() => {
    sharedAmbientAudioEngine.updateState(
      {
        isPlaying,
        muted,
        masterVolume,
        soundscape,
        cue: cue ?? FALLBACK_CUE,
      },
      Math.max(0.5, crossfadeDurationMs / 1000),
    )
  }, [isPlaying, muted, masterVolume, soundscape, cue, crossfadeDurationMs])

  // Silence cleanly when leaving the player without destroying session unlock state
  React.useEffect(() => {
    return () => {
      sharedAmbientAudioEngine.updateState({ isPlaying: false }, 0.4)
    }
  }, [])

  return {
    audioUnlocked,
    unlockAudio,
  }
}
