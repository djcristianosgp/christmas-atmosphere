import { SCENES_CATALOG } from './scenes'
import { CHRISTMAS_WORLDS } from './worlds'
import type { Atmosphere } from '@/types/atmosphere'
import type { SceneCategoryId } from '@/types/scene'
import type { WorldId } from '@/types/world'

function scenesForWorld(worldId: WorldId, fallbackCategories: SceneCategoryId[]): string[] {
  const byWorld = SCENES_CATALOG.filter((s) => s.worldId === worldId).map((s) => s.id)
  if (byWorld.length > 0) return byWorld
  const set = new Set(fallbackCategories)
  return SCENES_CATALOG.filter((s) => set.has(s.category)).map((s) => s.id)
}

const WORLD_CATEGORIES: Record<WorldId, SceneCategoryId[]> = {
  'cozy-christmas': ['cozy', 'decorations'],
  'enchanted-village': ['villages', 'winter'],
  'magic-of-christmas': ['santa', 'decorations'],
  'holy-night': ['traditional'],
}

export const ATMOSPHERES: Atmosphere[] = CHRISTMAS_WORLDS.map((world) => {
  const categories = WORLD_CATEGORIES[world.id]
  return {
    id: world.legacyAtmosphereId,
    worldId: world.id,
    world,
    name: world.name,
    subtitle: `${world.titleEn} • ${world.subtitle}`,
    description: world.description,
    accentColor: world.accentColor,
    previewImage: world.previewImage,
    categories,
    sceneIds: scenesForWorld(world.id, categories),
  }
})
