import type {
  Scene,
  SceneAmbience,
  SceneAnimationIntensity,
  SceneTransitionGroup,
  SceneVisualStyle,
} from '@/types/scene'
import type { AmbientAudioCue, LivingEffectType, WorldId } from '@/types/world'

const INDOOR_COZY_IDS = new Set([
  'cozy-fireplace-hearth',
  'cozy-pine-tree-glow',
  'cozy-dinner-table',
  'cozy-santa-armchair',
  'cozy-library-nook',
  'cozy-gingerbread-kitchen',
  'cozy-grand-piano',
  'cozy-playful-gifts',
  'cozy-mantle-microworld',
  'cozy-popup-storybook',
  'decorations-golden-ornaments',
  'decorations-festive-wreath',
  'decorations-bokeh-garland',
  'decorations-golden-bells',
  'decorations-nutcracker-guard',
  'decorations-embroidered-stockings',
  'decorations-advent-crown',
  'decorations-candy-cane-bow',
  'decorations-light-waterfall',
  'decorations-clockmaker-automaton',
  'decorations-musicbox-workbench',
  'santa-elf-workshop',
  'santa-north-pole-list',
  'santa-teddy-factory',
  'santa-golden-gifts',
  'traditional-sacred-candles',
  'traditional-chapel-candles',
  'traditional-cathedral-glass',
  'traditional-stained-glass-dusk',
])

const WINDOW_OR_GLASS_COZY_IDS = new Set([
  'cozy-candlelight-window',
  'cozy-wooden-cabin',
  'cozy-snowy-porch',
  'cozy-greenhouse-conservatory',
  'cozy-attic-lookout',
  'decorations-magic-snowglobe',
  'decorations-crystal-stars',
])

const CHIMNEY_VILLAGE_IDS = new Set([
  'villages-alpine-lights',
  'villages-christmas-market',
  'villages-express-train',
  'villages-sweet-bakery',
  'villages-chapel-snow',
  'villages-railway-station',
  'villages-hillside-cottages',
  'villages-treehouse-bakery',
  'villages-ice-canyon-express',
  'santa-chimney-magic',
  'santa-toy-express',
  'santa-snow-parade',
  'winter-mountain-cabin',
])

function resolveWorldId(scene: Scene): WorldId {
  if (scene.id.startsWith('phrase-')) {
    if (scene.category === 'traditional') return 'holy-night'
    if (scene.category === 'santa') return 'magic-of-christmas'
    if (scene.category === 'winter' || scene.category === 'villages') return 'enchanted-village'
    return 'cozy-christmas'
  }

  switch (scene.category) {
    case 'cozy':
      return 'cozy-christmas'
    case 'villages':
    case 'winter':
      return 'enchanted-village'
    case 'santa':
      return 'magic-of-christmas'
    case 'traditional':
      return 'holy-night'
    case 'decorations':
      if (
        scene.id === 'decorations-magic-snowglobe' ||
        scene.id === 'decorations-musicbox-workbench' ||
        scene.id === 'decorations-clockmaker-automaton' ||
        scene.id === 'decorations-nutcracker-guard' ||
        scene.id === 'decorations-crystal-stars'
      ) {
        return 'magic-of-christmas'
      }
      if (scene.id === 'decorations-advent-crown') {
        return 'holy-night'
      }
      return 'cozy-christmas'
  }
}

function resolveAmbience(scene: Scene): SceneAmbience {
  if (scene.category === 'traditional') return 'sacred'
  if (scene.category === 'villages') return 'village'
  if (scene.category === 'winter') {
    return scene.id.includes('constellation') || scene.id.includes('northern-lights')
      ? 'celestial'
      : 'forest'
  }
  if (scene.category === 'santa') {
    return scene.id.includes('workshop') ||
      scene.id.includes('factory') ||
      scene.id.includes('list')
      ? 'workshop'
      : 'celestial'
  }
  return 'hearth'
}

function resolveVisualStyle(scene: Scene, worldId: WorldId): SceneVisualStyle {
  if (scene.id.startsWith('phrase-')) return 'typography-editorial'
  switch (worldId) {
    case 'cozy-christmas':
      return 'warm-storybook'
    case 'enchanted-village':
      return 'alpine-nocturne'
    case 'magic-of-christmas':
      return 'festive-fantasy'
    case 'holy-night':
      return 'sacred-contemplative'
  }
}

function resolveIntensity(scene: Scene, worldId: WorldId): SceneAnimationIntensity {
  if (scene.id.startsWith('phrase-')) return 'calm'
  if (worldId === 'holy-night' || worldId === 'cozy-christmas') {
    return scene.id.includes('gingerbread') || scene.id.includes('playful') ? 'moderate' : 'calm'
  }
  if (
    scene.id.includes('express') ||
    scene.id.includes('parade') ||
    scene.id.includes('dancing') ||
    scene.id.includes('carousel') ||
    scene.id.includes('flyover') ||
    scene.id.includes('workshop')
  ) {
    return 'lively'
  }
  return 'moderate'
}

function resolveTransitionGroup(scene: Scene, ambience: SceneAmbience): SceneTransitionGroup {
  if (ambience === 'sacred') return 'sacred-light'
  if (INDOOR_COZY_IDS.has(scene.id)) return 'interior-warm'
  if (ambience === 'celestial') return 'night-sky'
  if (scene.id.startsWith('phrase-')) return 'festive-stage'
  return 'exterior-snow'
}

function resolveSupportedEffects(scene: Scene, worldId: WorldId): LivingEffectType[] {
  // Typography / Phrase scenes: keep ultra-clean & legible
  if (scene.id.startsWith('phrase-')) {
    const subtle: LivingEffectType[] = ['goldenReflections', 'sparkles', 'twinklingLights']
    if (scene.category === 'winter' || scene.category === 'santa') {
      subtle.push('luminousParticles')
    }
    return subtle
  }

  // Indoor cozy/workshop/chapel scenes: NO indoor blizzard snow or sky clouds!
  if (INDOOR_COZY_IDS.has(scene.id)) {
    const indoor: LivingEffectType[] = [
      'twinklingLights',
      'goldenReflections',
      'luminousParticles',
      'sparkles',
      'characterMotion',
    ]
    if (scene.category === 'santa' || scene.id.includes('musicbox') || scene.id.includes('automaton')) {
      indoor.push('magicTrails')
    }
    return indoor
  }

  // Window / Porch / Conservatory / Snowglobe scenes: gentle snow + warm lights
  if (WINDOW_OR_GLASS_COZY_IDS.has(scene.id)) {
    return [
      'snow',
      'twinklingLights',
      'goldenReflections',
      'sparkles',
      'luminousParticles',
      'softMist',
    ]
  }

  // Sacred outdoor scenes (Bethlehem, Manger, Wise Men): celestial & serene without heavy snowstorm
  if (worldId === 'holy-night') {
    const sacredEffects: LivingEffectType[] = [
      'goldenReflections',
      'sparkles',
      'shootingStars',
      'luminousParticles',
      'driftingClouds',
      'softMist',
      'distantLights',
    ]
    if (scene.id.includes('starry-choir') || scene.id.includes('midnight-bells')) {
      sacredEffects.push('snow')
    }
    return sacredEffects
  }

  // Outdoor Village & Winter Forest scenes
  if (worldId === 'enchanted-village') {
    const outdoor: LivingEffectType[] = [
      'snow',
      'twinklingLights',
      'distantLights',
      'driftingClouds',
      'softMist',
      'treeSway',
      'characterMotion',
    ]
    if (CHIMNEY_VILLAGE_IDS.has(scene.id)) {
      outdoor.push('chimneySmoke')
    }
    if (
      scene.id.includes('aurora') ||
      scene.id.includes('constellation') ||
      scene.id.includes('starlight') ||
      scene.id.includes('carousel')
    ) {
      outdoor.push('shootingStars', 'sparkles', 'luminousParticles')
    }
    return outdoor
  }

  // Outdoor Magic of Christmas (Santa, Sleigh, Reindeer, Balloon, North Star)
  const magicOutdoor: LivingEffectType[] = [
    'snow',
    'twinklingLights',
    'goldenReflections',
    'shootingStars',
    'luminousParticles',
    'sparkles',
    'magicTrails',
    'driftingClouds',
    'characterMotion',
  ]
  if (CHIMNEY_VILLAGE_IDS.has(scene.id)) {
    magicOutdoor.push('chimneySmoke', 'distantLights')
  }
  return magicOutdoor
}

function resolveAmbientAudio(scene: Scene, worldId: WorldId): AmbientAudioCue {
  const hasFireplace =
    scene.tags.includes('lareira') ||
    scene.tags.includes('fogo') ||
    scene.id.includes('fireplace') ||
    scene.id.includes('dinner') ||
    scene.id.includes('armchair') ||
    scene.id.includes('cabin') ||
    scene.id.includes('library') ||
    scene.id.includes('mantle') ||
    scene.id.includes('stockings')

  if (worldId === 'cozy-christmas') {
    return {
      musicMood: 'cozy-christmas',
      layers: {
        fireplace: hasFireplace ? 0.8 : 0.45,
        wind: INDOOR_COZY_IDS.has(scene.id) ? 0.12 : 0.3,
        bells: 0.15,
        village: 0.08,
      },
    }
  }

  if (worldId === 'enchanted-village') {
    const isVillage = scene.category === 'villages'
    return {
      musicMood: 'enchanted-village',
      layers: {
        fireplace: scene.id.includes('cabin') ? 0.35 : 0.05,
        wind: isVillage ? 0.38 : 0.58,
        bells: isVillage ? 0.42 : 0.22,
        village: isVillage ? 0.65 : 0.15,
      },
    }
  }

  if (worldId === 'magic-of-christmas') {
    return {
      musicMood: 'magic-of-christmas',
      layers: {
        fireplace: INDOOR_COZY_IDS.has(scene.id) ? 0.35 : 0.05,
        wind: INDOOR_COZY_IDS.has(scene.id) ? 0.15 : 0.42,
        bells: 0.68,
        village: scene.id.includes('workshop') || scene.id.includes('parade') ? 0.45 : 0.2,
      },
    }
  }

  return {
    musicMood: 'holy-night',
    layers: {
      fireplace: scene.id.includes('candles') ? 0.18 : 0.04,
      wind: INDOOR_COZY_IDS.has(scene.id) ? 0.08 : 0.28,
      bells: 0.52,
      village: scene.id.includes('bells') ? 0.32 : 0.1,
    },
  }
}

function resolveRecommendedDuration(worldId: WorldId, scene: Scene): number {
  if (scene.id.startsWith('phrase-')) return 14
  switch (worldId) {
    case 'cozy-christmas':
      return 22
    case 'enchanted-village':
      return 18
    case 'magic-of-christmas':
      return 16
    case 'holy-night':
      return 24
  }
}

export function enrichSceneMetadata(scene: Scene): Scene {
  const worldId = scene.worldId ?? resolveWorldId(scene)
  const ambience = scene.ambience ?? resolveAmbience(scene)
  const visualStyle = scene.visualStyle ?? resolveVisualStyle(scene, worldId)
  const animationIntensity = scene.animationIntensity ?? resolveIntensity(scene, worldId)
  const transitionGroup = scene.transitionGroup ?? resolveTransitionGroup(scene, ambience)
  const supportedEffects = scene.supportedEffects ?? resolveSupportedEffects(scene, worldId)
  const ambientAudio = scene.ambientAudio ?? resolveAmbientAudio(scene, worldId)
  const seamlessLoop = scene.seamlessLoop ?? (scene.format === 'scene2d' || scene.format === 'lottie')
  const recommendedDuration =
    scene.recommendedDuration ?? resolveRecommendedDuration(worldId, scene)

  return {
    ...scene,
    worldId,
    ambience,
    visualStyle,
    animationIntensity,
    transitionGroup,
    supportedEffects,
    ambientAudio,
    seamlessLoop,
    recommendedDuration,
  }
}
