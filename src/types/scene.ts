import type { AmbientAudioCue, LivingEffectType, WorldId } from './world'

export type SceneCategoryId =
  | 'cozy'
  | 'villages'
  | 'santa'
  | 'decorations'
  | 'winter'
  | 'traditional'

export type MediaFormat = 'mp4' | 'webm' | 'lottie' | 'scene2d'

export type SceneResolution = '1920x1080' | '3840x2160'

export type SceneAmbience =
  | 'hearth'
  | 'village'
  | 'celestial'
  | 'workshop'
  | 'forest'
  | 'sacred'

export type SceneVisualStyle =
  | 'warm-storybook'
  | 'alpine-nocturne'
  | 'festive-fantasy'
  | 'sacred-contemplative'
  | 'typography-editorial'

export type SceneAnimationIntensity = 'calm' | 'moderate' | 'lively'

export type SceneTransitionGroup =
  | 'interior-warm'
  | 'exterior-snow'
  | 'night-sky'
  | 'sacred-light'
  | 'festive-stage'

export interface SceneCategory {
  id: SceneCategoryId
  name: string
  description: string
  accentColor: string
}

export interface Scene {
  id: string
  name: string
  description: string
  category: SceneCategoryId
  filePath: string
  thumbnailPath: string
  durationSeconds: number
  resolution: SceneResolution
  format: MediaFormat
  tags: string[]
  /** Evolved optional metadata for Christmas Worlds & Living Christmas */
  worldId?: WorldId
  ambience?: SceneAmbience
  visualStyle?: SceneVisualStyle
  animationIntensity?: SceneAnimationIntensity
  transitionGroup?: SceneTransitionGroup
  supportedEffects?: LivingEffectType[]
  ambientAudio?: AmbientAudioCue
  seamlessLoop?: boolean
  recommendedDuration?: number
}
