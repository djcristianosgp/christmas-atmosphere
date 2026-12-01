import type { SceneCategoryId } from './scene'

export interface Atmosphere {
  id: string
  name: string
  subtitle: string
  description: string
  accentColor: string
  previewImage: string
  categories: SceneCategoryId[]
  sceneIds: string[]
}
