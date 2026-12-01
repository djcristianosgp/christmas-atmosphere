import { ATMOSPHERES } from '@/data/atmospheres'
import { SCENE_CATEGORIES } from '@/data/categories'
import { SCENES_CATALOG } from '@/data/scenes'
import { CHRISTMAS_WORLDS, getWorldById } from '@/data/worlds'
import type { Atmosphere } from '@/types/atmosphere'
import type { Scene, SceneCategory, SceneCategoryId } from '@/types/scene'
import type { ChristmasWorld, WorldId } from '@/types/world'

export interface SceneFilterOptions {
  category?: SceneCategoryId | 'all'
  worldId?: WorldId | 'all'
  query?: string
  onlyFavorites?: boolean
  favoriteIds?: string[]
}

/**
 * Media catalog service abstracting scene, category, world, and atmosphere data.
 * Designed to swap seamlessly from local catalog to a remote CDN / API in future versions.
 */
export const mediaCatalogService = {
  getCategories(): SceneCategory[] {
    return SCENE_CATEGORIES
  },

  getWorlds(): ChristmasWorld[] {
    return CHRISTMAS_WORLDS
  },

  getWorldById(id: string | null | undefined): ChristmasWorld | undefined {
    return getWorldById(id)
  },

  getAllScenes(): Scene[] {
    return SCENES_CATALOG
  },

  getSceneById(id: string): Scene | undefined {
    return SCENES_CATALOG.find((scene) => scene.id === id)
  },

  getScenesByIds(ids: string[]): Scene[] {
    const map = new Map(SCENES_CATALOG.map((scene) => [scene.id, scene]))
    return ids.map((id) => map.get(id)).filter((s): s is Scene => Boolean(s))
  },

  getScenesByWorld(worldId: WorldId): Scene[] {
    return SCENES_CATALOG.filter((scene) => scene.worldId === worldId)
  },

  filterScenes(options: SceneFilterOptions): Scene[] {
    const {
      category = 'all',
      worldId = 'all',
      query = '',
      onlyFavorites = false,
      favoriteIds = [],
    } = options
    const normalizedQuery = query.trim().toLowerCase()
    const favoriteSet = new Set(favoriteIds)

    return SCENES_CATALOG.filter((scene) => {
      if (category !== 'all' && scene.category !== category) return false
      if (worldId !== 'all' && scene.worldId !== worldId) return false
      if (onlyFavorites && !favoriteSet.has(scene.id)) return false
      if (normalizedQuery) {
        const matchesName = scene.name.toLowerCase().includes(normalizedQuery)
        const matchesDesc = scene.description.toLowerCase().includes(normalizedQuery)
        const matchesTag = scene.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
        if (!matchesName && !matchesDesc && !matchesTag) return false
      }
      return true
    })
  },

  getAtmospheres(): Atmosphere[] {
    return ATMOSPHERES
  },

  getAtmosphereById(id: string): Atmosphere | undefined {
    return ATMOSPHERES.find((atm) => atm.id === id || atm.worldId === id)
  },

  getAtmosphereScenes(atmosphereOrWorldId: string): Scene[] {
    const atm = this.getAtmosphereById(atmosphereOrWorldId)
    if (!atm) return SCENES_CATALOG
    const scenes = this.getScenesByIds(atm.sceneIds)
    return scenes.length > 0 ? scenes : SCENES_CATALOG
  },
}
