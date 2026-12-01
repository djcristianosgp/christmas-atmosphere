import type { SoundscapePreferences } from '@/types/preferences'
import type { AmbientAudioCue, SoundLayerId, WorldId } from '@/types/world'

interface WorldMusicPalette {
  chords: number[][]
  melodyNotes: number[]
  stepMs: number
  padCutoffHz: number
}

const WORLD_MUSIC_PALETTES: Record<WorldId, WorldMusicPalette> = {
  'cozy-christmas': {
    // Warm Fmaj7 -> Dm7 -> Bbmaj7 -> C6
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 220.0, 261.63, 349.23],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 220.0, 329.63],
    ],
    melodyNotes: [523.25, 587.33, 659.25, 698.46, 880.0, 698.46, 659.25, 523.25],
    stepMs: 2600,
    padCutoffHz: 680,
  },
  'enchanted-village': {
    // Gentle Gmaj7 -> Em7 -> Cmaj7 -> Dadd9
    chords: [
      [196.0, 246.94, 293.66, 369.99],
      [164.81, 246.94, 293.66, 392.0],
      [130.81, 196.0, 246.94, 329.63],
      [146.83, 220.0, 293.66, 329.63],
    ],
    melodyNotes: [587.33, 659.25, 739.99, 783.99, 987.77, 783.99, 659.25, 587.33],
    stepMs: 2200,
    padCutoffHz: 760,
  },
  'magic-of-christmas': {
    // Sparkling Dmaj7 -> Bm7 -> Gmaj7 -> A6
    chords: [
      [146.83, 220.0, 277.18, 369.99],
      [123.47, 185.0, 246.94, 329.63],
      [196.0, 246.94, 293.66, 369.99],
      [220.0, 277.18, 329.63, 369.99],
    ],
    melodyNotes: [587.33, 739.99, 880.0, 1108.73, 987.77, 880.0, 739.99, 659.25],
    stepMs: 1850,
    padCutoffHz: 880,
  },
  'holy-night': {
    // Contemplative Cmaj7 -> Am7 -> Fmaj7 -> Gsus4
    chords: [
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 261.63],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 261.63, 293.66, 392.0],
    ],
    melodyNotes: [523.25, 493.88, 440.0, 392.0, 523.25, 659.25, 587.33, 523.25],
    stepMs: 3200,
    padCutoffHz: 560,
  },
}

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate
  const length = sampleRate * seconds
  const buffer = ctx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)

  let b0 = 0
  let b1 = 0
  let b2 = 0
  let b3 = 0
  let b4 = 0
  let b5 = 0
  let b6 = 0

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    b0 = 0.99886 * b0 + white * 0.0555179
    b1 = 0.99332 * b1 + white * 0.0750759
    b2 = 0.969 * b2 + white * 0.153852
    b3 = 0.8665 * b3 + white * 0.3104856
    b4 = 0.55 * b4 + white * 0.5329522
    b5 = -0.7616 * b5 - white * 0.016898
    const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362
    b6 = white * 0.115926
    data[i] = pink * 0.08
  }

  return buffer
}

export interface AudioMixState {
  masterVolume: number
  muted: boolean
  isPlaying: boolean
  soundscape: SoundscapePreferences
  cue: AmbientAudioCue
}

/**
 * Independent, singleton-safe Web Audio soundscape engine.
 * - Never initializes or plays audio before an explicit user interaction.
 * - Supports 5 independent layers (music, fireplace, wind, bells, village).
 * - Smoothly crossfades gains & musical moods across scenes without duplicating nodes.
 */
export class AmbientAudioEngine {
  private ctx: AudioContext | null = null
  private unlockedByUser = false
  private masterGain: GainNode | null = null
  private layerGains: Partial<Record<SoundLayerId, GainNode>> = {}
  private padOscillators: OscillatorNode[] = []
  private padFilter: BiquadFilterNode | null = null
  private noiseSources: AudioBufferSourceNode[] = []
  private lfoOscillators: OscillatorNode[] = []
  private noiseBuffer: AudioBuffer | null = null

  private musicTimer: number | null = null
  private crackleTimer: number | null = null
  private bellTimer: number | null = null
  private villageChimeTimer: number | null = null

  private chordCursor = 0
  private noteCursor = 0

  private state: AudioMixState = {
    masterVolume: 0.65,
    muted: true,
    isPlaying: false,
    soundscape: {
      musicEnabled: true,
      layerVolumes: {
        music: 0.45,
        fireplace: 0.55,
        wind: 0.35,
        bells: 0.35,
        village: 0.35,
      },
    },
    cue: {
      musicMood: 'cozy-christmas',
      layers: { fireplace: 0.65, wind: 0.2, bells: 0.15, village: 0.1 },
    },
  }

  public isUnlocked(): boolean {
    return this.unlockedByUser
  }

  /**
   * Must be invoked inside an explicit user click / keydown handler.
   */
  public async unlockFromUserGesture(): Promise<boolean> {
    this.unlockedByUser = true
    if (typeof window === 'undefined') return false

    const AudioCtx =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return false

    if (!this.ctx) {
      this.ctx = new AudioCtx()
      this.buildAudioGraph(this.ctx)
    }

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume()
      } catch {
        return false
      }
    }

    this.applySmoothMix(0.45)
    this.ensureSchedulersRunning()
    return true
  }

  public updateState(next: Partial<AudioMixState>, crossfadeSeconds = 1.6): void {
    const prevMood = this.state.cue.musicMood
    this.state = {
      ...this.state,
      ...next,
      soundscape: next.soundscape ?? this.state.soundscape,
      cue: next.cue ?? this.state.cue,
    }

    if (!this.unlockedByUser || !this.ctx) {
      return
    }

    if (this.state.muted || !this.state.isPlaying) {
      this.applySmoothMix(0.35)
      return
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    if (prevMood !== this.state.cue.musicMood) {
      this.crossfadePadHarmony(crossfadeSeconds)
    }

    this.applySmoothMix(crossfadeSeconds)
    this.ensureSchedulersRunning()
  }

  public getActiveLayerTargetGain(layer: SoundLayerId): number {
    if (this.state.muted || !this.state.isPlaying) return 0
    const userVol = this.state.soundscape.layerVolumes[layer] ?? 0
    if (layer === 'music') {
      return this.state.soundscape.musicEnabled ? userVol * 0.28 : 0
    }
    const cueWeight = this.state.cue.layers[layer] ?? 0.35
    const EffectiveWeight = 0.25 + cueWeight * 0.75
    return userVol * EffectiveWeight * 0.45
  }

  public getActiveNodeCount(): number {
    return (
      this.padOscillators.length +
      this.noiseSources.length +
      this.lfoOscillators.length
    )
  }

  public dispose(): void {
    this.clearTimers()
    for (const osc of this.padOscillators) {
      try {
        osc.stop()
        osc.disconnect()
      } catch {
        // Ignore already stopped
      }
    }
    for (const src of this.noiseSources) {
      try {
        src.stop()
        src.disconnect()
      } catch {
        // Ignore
      }
    }
    for (const lfo of this.lfoOscillators) {
      try {
        lfo.stop()
        lfo.disconnect()
      } catch {
        // Ignore
      }
    }
    this.padOscillators = []
    this.noiseSources = []
    this.lfoOscillators = []
    this.layerGains = {}
    if (this.ctx) {
      this.ctx.close().catch(() => {})
      this.ctx = null
    }
    this.unlockedByUser = false
  }

  private buildAudioGraph(ctx: AudioContext): void {
    this.noiseBuffer = createPinkNoiseBuffer(ctx, 4)

    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    this.masterGain = master

    const layers: SoundLayerId[] = ['music', 'fireplace', 'wind', 'bells', 'village']
    for (const id of layers) {
      const g = ctx.createGain()
      g.gain.value = 0
      g.connect(master)
      this.layerGains[id] = g
    }

    // 1. Warm Musical Pad (4 gentle triangle/sine voices through low-pass filter)
    const padFilter = ctx.createBiquadFilter()
    padFilter.type = 'lowpass'
    padFilter.frequency.value = 680
    padFilter.Q.value = 0.7
    const padSubGain = ctx.createGain()
    padSubGain.gain.value = 0.22
    padFilter.connect(padSubGain)
    padSubGain.connect(this.layerGains.music!)
    this.padFilter = padFilter

    const initialMood = this.state.cue.musicMood ?? 'cozy-christmas'
    const initialChord = WORLD_MUSIC_PALETTES[initialMood].chords[0]
    for (let i = 0; i < 4; i++) {
      const osc = ctx.createOscillator()
      osc.type = i % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.value = initialChord[i] ?? 220
      osc.detune.value = (i - 1.5) * 4
      const voiceGain = ctx.createGain()
      voiceGain.gain.value = 0.22
      osc.connect(voiceGain)
      voiceGain.connect(padFilter)
      osc.start()
      this.padOscillators.push(osc)
    }

    // 2. Fireplace Hearth Warm Rumble
    const fireNoise = ctx.createBufferSource()
    fireNoise.buffer = this.noiseBuffer
    fireNoise.loop = true
    const fireFilter = ctx.createBiquadFilter()
    fireFilter.type = 'lowpass'
    fireFilter.frequency.value = 230
    const fireGain = ctx.createGain()
    fireGain.gain.value = 0.65
    fireNoise.connect(fireFilter)
    fireFilter.connect(fireGain)
    fireGain.connect(this.layerGains.fireplace!)
    fireNoise.start()
    this.noiseSources.push(fireNoise)

    // 3. Soft Winter Wind (modulated band-pass breeze)
    const windNoise = ctx.createBufferSource()
    windNoise.buffer = this.noiseBuffer
    windNoise.loop = true
    windNoise.playbackRate.value = 0.82
    const windFilter = ctx.createBiquadFilter()
    windFilter.type = 'bandpass'
    windFilter.frequency.value = 310
    windFilter.Q.value = 2.6

    const windLfo = ctx.createOscillator()
    windLfo.type = 'sine'
    windLfo.frequency.value = 0.085
    const windLfoDepth = ctx.createGain()
    windLfoDepth.gain.value = 135
    windLfo.connect(windLfoDepth)
    windLfoDepth.connect(windFilter.frequency)

    const windSubGain = ctx.createGain()
    windSubGain.gain.value = 0.55
    windNoise.connect(windFilter)
    windFilter.connect(windSubGain)
    windSubGain.connect(this.layerGains.wind!)
    windNoise.start()
    windLfo.start()
    this.noiseSources.push(windNoise)
    this.lfoOscillators.push(windLfo)

    // 4. Village Distant Evening Atmosphere
    const villageNoise = ctx.createBufferSource()
    villageNoise.buffer = this.noiseBuffer
    villageNoise.loop = true
    villageNoise.playbackRate.value = 0.64
    const villageFilter = ctx.createBiquadFilter()
    villageFilter.type = 'bandpass'
    villageFilter.frequency.value = 440
    villageFilter.Q.value = 1.8
    const villageSub = ctx.createGain()
    villageSub.gain.value = 0.32
    villageNoise.connect(villageFilter)
    villageFilter.connect(villageSub)
    villageSub.connect(this.layerGains.village!)
    villageNoise.start()
    this.noiseSources.push(villageNoise)
  }

  private applySmoothMix(crossfadeSeconds: number): void {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    const tau = Math.max(0.12, crossfadeSeconds / 3)

    const targetMaster =
      this.state.muted || !this.state.isPlaying
        ? 0
        : Math.max(0, Math.min(1, this.state.masterVolume))
    this.masterGain.gain.setTargetAtTime(targetMaster, now, tau)

    const layers: SoundLayerId[] = ['music', 'fireplace', 'wind', 'bells', 'village']
    for (const layer of layers) {
      const node = this.layerGains[layer]
      if (!node) continue
      node.gain.setTargetAtTime(this.getActiveLayerTargetGain(layer), now, tau)
    }
  }

  private crossfadePadHarmony(crossfadeSeconds: number): void {
    if (!this.ctx || !this.padFilter) return
    const mood = this.state.cue.musicMood ?? 'cozy-christmas'
    const palette = WORLD_MUSIC_PALETTES[mood]
    const chord = palette.chords[this.chordCursor % palette.chords.length]
    const now = this.ctx.currentTime
    const tau = Math.max(0.25, crossfadeSeconds / 2.5)

    this.padFilter.frequency.setTargetAtTime(palette.padCutoffHz, now, tau)
    for (let i = 0; i < this.padOscillators.length; i++) {
      const freq = chord[i] ?? 220
      this.padOscillators[i].frequency.setTargetAtTime(freq, now, tau)
    }
  }

  private ensureSchedulersRunning(): void {
    if (typeof window === 'undefined') return

    if (this.musicTimer === null) {
      const stepMusic = () => {
        const mood = this.state.cue.musicMood ?? 'cozy-christmas'
        const palette = WORLD_MUSIC_PALETTES[mood]
        if (
          this.ctx &&
          !this.state.muted &&
          this.state.isPlaying &&
          this.state.soundscape.musicEnabled &&
          this.state.soundscape.layerVolumes.music > 0.02
        ) {
          this.triggerCelestaStep(palette)
        }
        this.musicTimer = window.setTimeout(stepMusic, palette.stepMs)
      }
      this.musicTimer = window.setTimeout(stepMusic, 900)
    }

    if (this.crackleTimer === null) {
      const stepCrackle = () => {
        if (
          this.ctx &&
          !this.state.muted &&
          this.state.isPlaying &&
          this.getActiveLayerTargetGain('fireplace') > 0.01
        ) {
          this.triggerFireplaceCrackle()
        }
        const nextDelay = 180 + Math.random() * 680
        this.crackleTimer = window.setTimeout(stepCrackle, nextDelay)
      }
      this.crackleTimer = window.setTimeout(stepCrackle, 350)
    }

    if (this.bellTimer === null) {
      const stepBells = () => {
        if (
          this.ctx &&
          !this.state.muted &&
          this.state.isPlaying &&
          this.getActiveLayerTargetGain('bells') > 0.01
        ) {
          this.triggerDistantSleighBell()
        }
        const nextDelay = 5200 + Math.random() * 6400
        this.bellTimer = window.setTimeout(stepBells, nextDelay)
      }
      this.bellTimer = window.setTimeout(stepBells, 2600)
    }

    if (this.villageChimeTimer === null) {
      const stepVillage = () => {
        if (
          this.ctx &&
          !this.state.muted &&
          this.state.isPlaying &&
          this.getActiveLayerTargetGain('village') > 0.02
        ) {
          this.triggerVillageClockBell()
        }
        const nextDelay = 14000 + Math.random() * 11000
        this.villageChimeTimer = window.setTimeout(stepVillage, nextDelay)
      }
      this.villageChimeTimer = window.setTimeout(stepVillage, 6000)
    }
  }

  private triggerCelestaStep(palette: WorldMusicPalette): void {
    if (!this.ctx || !this.layerGains.music) return
    const now = this.ctx.currentTime

    // Advance chord every 2 melody steps
    if (this.noteCursor % 2 === 0) {
      this.chordCursor = (this.chordCursor + 1) % palette.chords.length
      const chord = palette.chords[this.chordCursor]
      for (let i = 0; i < this.padOscillators.length; i++) {
        this.padOscillators[i].frequency.setTargetAtTime(chord[i] ?? 220, now, 0.55)
      }
    }

    const freq = palette.melodyNotes[this.noteCursor % palette.melodyNotes.length]
    this.noteCursor = (this.noteCursor + 1) % palette.melodyNotes.length

    // Soft celesta / music-box note (fundamental + gentle octave overtone)
    const osc = this.ctx.createOscillator()
    const overtone = this.ctx.createOscillator()
    const env = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.value = freq
    overtone.type = 'sine'
    overtone.frequency.value = freq * 2

    const overtoneMix = this.ctx.createGain()
    overtoneMix.gain.value = 0.14

    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(0.18, now + 0.04)
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.4)

    osc.connect(env)
    overtone.connect(overtoneMix)
    overtoneMix.connect(env)
    env.connect(this.layerGains.music)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + 2.5)
    overtone.stop(now + 2.5)
  }

  private triggerFireplaceCrackle(): void {
    if (!this.ctx || !this.noiseBuffer || !this.layerGains.fireplace) return
    const now = this.ctx.currentTime
    const burst = this.ctx.createBufferSource()
    burst.buffer = this.noiseBuffer
    const offset = Math.random() * Math.max(0.1, this.noiseBuffer.duration - 0.1)

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1200 + Math.random() * 2100
    filter.Q.value = 3.5

    const env = this.ctx.createGain()
    const peak = 0.12 + Math.random() * 0.22
    env.gain.setValueAtTime(0.001, now)
    env.gain.linearRampToValueAtTime(peak, now + 0.004)
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.035)

    burst.connect(filter)
    filter.connect(env)
    env.connect(this.layerGains.fireplace)

    burst.start(now, offset, 0.05)
  }

  private triggerDistantSleighBell(): void {
    if (!this.ctx || !this.layerGains.bells) return
    const now = this.ctx.currentTime
    const baseFreqs = [1046.5, 1318.5, 1567.98]
    const chosen = baseFreqs[Math.floor(Math.random() * baseFreqs.length)]

    // Soft double-jingle shimmer
    for (let hit = 0; hit < 2; hit++) {
      const start = now + hit * 0.16
      const osc = this.ctx.createOscillator()
      const shimmer = this.ctx.createOscillator()
      const env = this.ctx.createGain()

      osc.type = 'sine'
      osc.frequency.value = chosen
      shimmer.type = 'sine'
      shimmer.frequency.value = chosen * 2.41

      const shimmerGain = this.ctx.createGain()
      shimmerGain.gain.value = 0.2

      env.gain.setValueAtTime(0.0001, start)
      env.gain.linearRampToValueAtTime(0.11 - hit * 0.03, start + 0.015)
      env.gain.exponentialRampToValueAtTime(0.0005, start + 1.8)

      osc.connect(env)
      shimmer.connect(shimmerGain)
      shimmerGain.connect(env)
      env.connect(this.layerGains.bells)

      osc.start(start)
      shimmer.start(start)
      osc.stop(start + 1.9)
      shimmer.stop(start + 1.9)
    }
  }

  private triggerVillageClockBell(): void {
    if (!this.ctx || !this.layerGains.village) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const filter = this.ctx.createBiquadFilter()
    const env = this.ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.value = 293.66 // Warm distant D4 bell
    filter.type = 'lowpass'
    filter.frequency.value = 620

    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(0.16, now + 0.03)
    env.gain.exponentialRampToValueAtTime(0.0006, now + 3.2)

    osc.connect(filter)
    filter.connect(env)
    env.connect(this.layerGains.village)

    osc.start(now)
    osc.stop(now + 3.3)
  }

  private clearTimers(): void {
    if (typeof window === 'undefined') return
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer)
      this.musicTimer = null
    }
    if (this.crackleTimer !== null) {
      window.clearTimeout(this.crackleTimer)
      this.crackleTimer = null
    }
    if (this.bellTimer !== null) {
      window.clearTimeout(this.bellTimer)
      this.bellTimer = null
    }
    if (this.villageChimeTimer !== null) {
      window.clearTimeout(this.villageChimeTimer)
      this.villageChimeTimer = null
    }
  }
}

export const sharedAmbientAudioEngine = new AmbientAudioEngine()
