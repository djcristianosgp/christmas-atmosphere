import type { SceneCategoryId } from './scene'
import type { ChristmasWorld, WorldId } from './world'

export interface Atmosphere {
  id: string
  worldId?: WorldId
  world?: ChristmasWorld
  name: string
  subtitle: string
  description: string
  accentColor: string
  previewImage: string
  categories: SceneCategoryId[]
  sceneIds: string[]
}
