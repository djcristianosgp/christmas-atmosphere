export type SceneCategoryId =
  | 'cozy'
  | 'villages'
  | 'santa'
  | 'decorations'
  | 'winter'
  | 'traditional'

export type MediaFormat = 'mp4' | 'webm' | 'lottie' | 'scene2d'

export type SceneResolution = '1920x1080' | '3840x2160'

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
}
