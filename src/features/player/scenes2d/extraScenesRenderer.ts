import {
  drawAngel,
  drawCarousel,
  drawChristmasTrain,
  drawDeer,
  drawElfCharacter,
  drawMagicalSparkles,
  drawNutcracker,
  drawPenguinCharacter,
  drawSnowGlobe,
} from './characterHelpers'
import {
  drawChristmasTree,
  drawFireplace,
  drawFlyingSleigh,
  drawGiftBox,
  drawMoon,
  drawRoundedRect,
  drawSantaCharacter,
  drawSkyGradient,
  drawSnowfall,
  drawSnowmanCharacter,
  drawStar,
  drawStringLights,
  drawTwinklingStars,
} from './drawHelpers'

export interface ExtraSceneRecipe {
  skyTop: string
  skyBottom: string
  groundColor?: string
  hasMoon?: boolean
  hasSnow?: boolean
  hasTree?: boolean
  hasFireplace?: boolean
  hasSleigh?: boolean
  hasTrain?: boolean
  hasCarousel?: boolean
  hasSnowGlobe?: boolean
  hasHouses?: boolean
  hasStringLights?: boolean
  hasSparkles?: boolean
  hasStarOfBethlehem?: boolean
  characters: Array<
    | 'santa'
    | 'snowman'
    | 'elf-green'
    | 'elf-red'
    | 'penguin'
    | 'nutcracker'
    | 'angel'
    | 'deer'
  >
}

const EXTRA_RECIPES: Record<string, ExtraSceneRecipe> = {
  // === COZY (+8) ===
  'cozy-dinner-table': {
    skyTop: '#2e1612',
    skyBottom: '#1a0c0a',
    hasFireplace: true,
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: [],
  },
  'cozy-santa-armchair': {
    skyTop: '#3b1814',
    skyBottom: '#1e0e0b',
    hasFireplace: true,
    hasTree: true,
    hasStringLights: true,
    characters: ['santa'],
  },
  'cozy-wooden-cabin': {
    skyTop: '#3f2212',
    skyBottom: '#24130a',
    hasFireplace: true,
    hasTree: true,
    hasSnow: true,
    characters: ['deer'],
  },
  'cozy-library-nook': {
    skyTop: '#162436',
    skyBottom: '#0f172a',
    hasFireplace: true,
    hasTree: true,
    hasSparkles: true,
    characters: ['nutcracker'],
  },
  'cozy-gingerbread-kitchen': {
    skyTop: '#4a2118',
    skyBottom: '#2b120d',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['elf-green', 'elf-red'],
  },
  'cozy-snowy-porch': {
    skyTop: '#0f172a',
    skyBottom: '#1e293b',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasTree: true,
    hasStringLights: true,
    characters: ['snowman'],
  },
  'cozy-grand-piano': {
    skyTop: '#1c1917',
    skyBottom: '#0c0a09',
    hasFireplace: true,
    hasTree: true,
    hasSparkles: true,
    characters: ['angel'],
  },
  'cozy-playful-gifts': {
    skyTop: '#451a1a',
    skyBottom: '#1c0b0b',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['elf-green', 'nutcracker'],
  },

  // === VILLAGES (+8) ===
  'villages-christmas-market': {
    skyTop: '#0b1324',
    skyBottom: '#1e3a5f',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    hasTree: true,
    hasStringLights: true,
    characters: ['snowman', 'elf-red'],
  },
  'villages-express-train': {
    skyTop: '#0a1120',
    skyBottom: '#1b2b48',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    hasTrain: true,
    characters: ['santa'],
  },
  'villages-sweet-bakery': {
    skyTop: '#1a162d',
    skyBottom: '#2d1e3e',
    groundColor: '#f1f5f9',
    hasSnow: true,
    hasHouses: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['elf-green'],
  },
  'villages-chapel-snow': {
    skyTop: '#09111f',
    skyBottom: '#172554',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    hasStarOfBethlehem: true,
    characters: [],
  },
  'villages-stone-bridge': {
    skyTop: '#0c192c',
    skyBottom: '#1e3a5f',
    groundColor: '#cbd5e1',
    hasMoon: true,
    hasSnow: true,
    hasTree: true,
    hasSleigh: true,
    characters: ['deer'],
  },
  'villages-magic-carousel': {
    skyTop: '#0f172a',
    skyBottom: '#1e293b',
    groundColor: '#f1f5f9',
    hasSnow: true,
    hasCarousel: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['elf-red', 'snowman'],
  },
  'villages-railway-station': {
    skyTop: '#0b1324',
    skyBottom: '#1e293b',
    groundColor: '#e2e8f0',
    hasSnow: true,
    hasHouses: true,
    hasTrain: true,
    hasStringLights: true,
    characters: ['nutcracker'],
  },
  'villages-hillside-cottages': {
    skyTop: '#081221',
    skyBottom: '#164B36',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    hasTree: true,
    characters: ['penguin'],
  },

  // === SANTA (+9) ===
  'santa-elf-workshop': {
    skyTop: '#164B36',
    skyBottom: '#0c291e',
    groundColor: '#78350f',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['santa', 'elf-green', 'elf-red'],
  },
  'santa-chimney-magic': {
    skyTop: '#09101f',
    skyBottom: '#172554',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    hasSleigh: true,
    characters: ['santa'],
  },
  'santa-city-flyover': {
    skyTop: '#0a0f1d',
    skyBottom: '#1e293b',
    groundColor: '#334155',
    hasMoon: true,
    hasSnow: true,
    hasSleigh: true,
    hasHouses: true,
    hasSparkles: true,
    characters: [],
  },
  'santa-reindeer-meadow': {
    skyTop: '#0b192c',
    skyBottom: '#164B36',
    groundColor: '#f1f5f9',
    hasMoon: true,
    hasSnow: true,
    hasTree: true,
    characters: ['deer', 'santa'],
  },
  'santa-north-pole-list': {
    skyTop: '#7f1d1d',
    skyBottom: '#450a0a',
    groundColor: '#F5F2EA',
    hasSnow: true,
    hasTree: true,
    hasSparkles: true,
    characters: ['santa', 'elf-green'],
  },
  'santa-dancing-duo': {
    skyTop: '#101827',
    skyBottom: '#164B36',
    groundColor: '#F5F2EA',
    hasSnow: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['santa', 'snowman'],
  },
  'santa-toy-express': {
    skyTop: '#0f172a',
    skyBottom: '#1e3a5f',
    groundColor: '#F5F2EA',
    hasMoon: true,
    hasSnow: true,
    hasTrain: true,
    hasTree: true,
    characters: ['santa', 'elf-red'],
  },
  'santa-teddy-factory': {
    skyTop: '#4c1d24',
    skyBottom: '#2b0d12',
    groundColor: '#78350f',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['elf-green', 'elf-red'],
  },
  'santa-snow-parade': {
    skyTop: '#0b1324',
    skyBottom: '#1e3a5f',
    groundColor: '#F5F2EA',
    hasSnow: true,
    hasTrain: true,
    hasSleigh: true,
    characters: ['santa', 'nutcracker', 'snowman'],
  },

  // === DECORATIONS (+8) ===
  'decorations-golden-bells': {
    skyTop: '#1f1610',
    skyBottom: '#101827',
    hasStringLights: true,
    hasSparkles: true,
    hasTree: true,
    characters: [],
  },
  'decorations-nutcracker-guard': {
    skyTop: '#2b1215',
    skyBottom: '#101827',
    groundColor: '#451a03',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['nutcracker'],
  },
  'decorations-crystal-stars': {
    skyTop: '#091326',
    skyBottom: '#1e3a5f',
    hasSnow: true,
    hasSparkles: true,
    hasStarOfBethlehem: true,
    characters: [],
  },
  'decorations-embroidered-stockings': {
    skyTop: '#2d1510',
    skyBottom: '#180b08',
    hasFireplace: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: [],
  },
  'decorations-advent-crown': {
    skyTop: '#0f1f18',
    skyBottom: '#07120e',
    hasSparkles: true,
    hasStringLights: true,
    characters: ['angel'],
  },
  'decorations-candy-cane-bow': {
    skyTop: '#4a1219',
    skyBottom: '#1f080b',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: ['elf-red'],
  },
  'decorations-magic-snowglobe': {
    skyTop: '#0c1626',
    skyBottom: '#101827',
    hasSnowGlobe: true,
    hasSparkles: true,
    hasSnow: true,
    characters: [],
  },
  'decorations-light-waterfall': {
    skyTop: '#0a101f',
    skyBottom: '#164B36',
    hasTree: true,
    hasStringLights: true,
    hasSparkles: true,
    characters: [],
  },

  // === WINTER (+9) ===
  'winter-skating-penguins': {
    skyTop: '#0c1b2e',
    skyBottom: '#1e3a5f',
    groundColor: '#bae6fd',
    hasMoon: true,
    hasSnow: true,
    hasTree: true,
    characters: ['penguin', 'snowman'],
  },
  'winter-forest-deer': {
    skyTop: '#091424',
    skyBottom: '#164B36',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasTree: true,
    characters: ['deer'],
  },
  'winter-mountain-cabin': {
    skyTop: '#0b1324',
    skyBottom: '#1e293b',
    groundColor: '#f1f5f9',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    characters: ['snowman'],
  },
  'winter-snowman-friends': {
    skyTop: '#172554',
    skyBottom: '#1e3a5f',
    groundColor: '#F5F2EA',
    hasSnow: true,
    hasTree: true,
    hasSparkles: true,
    characters: ['snowman', 'penguin'],
  },
  'winter-moonlit-waterfall': {
    skyTop: '#08101c',
    skyBottom: '#1e3a5f',
    groundColor: '#cbd5e1',
    hasMoon: true,
    hasSnow: true,
    hasSparkles: true,
    characters: ['deer'],
  },
  'winter-giant-pines': {
    skyTop: '#091521',
    skyBottom: '#0f2922',
    groundColor: '#e2e8f0',
    hasSnow: true,
    hasTree: true,
    characters: ['deer'],
  },
  'winter-husky-trail': {
    skyTop: '#0a1428',
    skyBottom: '#1e3a5f',
    groundColor: '#f1f5f9',
    hasMoon: true,
    hasSnow: true,
    hasSleigh: true,
    characters: ['penguin'],
  },
  'winter-cardinal-branch': {
    skyTop: '#0f172a',
    skyBottom: '#334155',
    groundColor: '#F5F2EA',
    hasSnow: true,
    hasTree: true,
    hasSparkles: true,
    characters: ['snowman'],
  },
  'winter-polar-constellations': {
    skyTop: '#050914',
    skyBottom: '#0f172a',
    groundColor: '#cbd5e1',
    hasMoon: true,
    hasSnow: true,
    hasSparkles: true,
    hasSleigh: true,
    characters: [],
  },

  // === TRADITIONAL (+8) ===
  'traditional-golden-angels': {
    skyTop: '#091124',
    skyBottom: '#1e293b',
    hasStarOfBethlehem: true,
    hasSparkles: true,
    characters: ['angel'],
  },
  'traditional-three-wise-men': {
    skyTop: '#070c18',
    skyBottom: '#172554',
    groundColor: '#1e293b',
    hasStarOfBethlehem: true,
    hasSparkles: true,
    characters: [],
  },
  'traditional-manger-light': {
    skyTop: '#0a0f1d',
    skyBottom: '#1e1b4b',
    groundColor: '#1e293b',
    hasStarOfBethlehem: true,
    hasSparkles: true,
    characters: ['angel'],
  },
  'traditional-cathedral-glass': {
    skyTop: '#1e1b4b',
    skyBottom: '#312e81',
    hasStarOfBethlehem: true,
    hasSparkles: true,
    characters: ['angel'],
  },
  'traditional-midnight-bells': {
    skyTop: '#08101e',
    skyBottom: '#164B36',
    groundColor: '#e2e8f0',
    hasMoon: true,
    hasSnow: true,
    hasHouses: true,
    hasStarOfBethlehem: true,
    characters: [],
  },
  'traditional-chapel-candles': {
    skyTop: '#1a1016',
    skyBottom: '#0f0a0e',
    hasFireplace: true,
    hasSparkles: true,
    characters: ['angel'],
  },
  'traditional-starry-choir': {
    skyTop: '#091224',
    skyBottom: '#162447',
    groundColor: '#e2e8f0',
    hasSnow: true,
    hasStarOfBethlehem: true,
    hasSparkles: true,
    characters: ['angel'],
  },
  'traditional-peace-dove': {
    skyTop: '#0b1628',
    skyBottom: '#164B36',
    hasStarOfBethlehem: true,
    hasSparkles: true,
    characters: ['angel'],
  },
}

export function isExtraSceneId(sceneId: string): boolean {
  return sceneId in EXTRA_RECIPES
}

export function renderExtraScene2D(
  sceneId: string,
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const recipe = EXTRA_RECIPES[sceneId]
  if (!recipe) return

  const scaleBase = Math.min(w, h) / 720

  // 1. Sky
  drawSkyGradient(ctx, w, h, recipe.skyTop, recipe.skyBottom)
  drawTwinklingStars(ctx, w, h, t, 50, 0.65)

  // 2. Moon or Star of Bethlehem
  if (recipe.hasMoon) {
    drawMoon(ctx, w * 0.8, h * 0.2, Math.min(w, h) * 0.08, t)
  }
  if (recipe.hasStarOfBethlehem) {
    const sx = w * 0.5
    const sy = h * 0.22
    const pulse = 1 + 0.1 * Math.sin(t * 2.2)
    const glow = ctx.createRadialGradient(sx, sy, 4, sx, sy, Math.min(w, h) * 0.34 * pulse)
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.85)')
    glow.addColorStop(0.5, 'rgba(217, 182, 111, 0.2)')
    glow.addColorStop(1, 'rgba(217, 182, 111, 0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(sx, sy, Math.min(w, h) * 0.34 * pulse, 0, Math.PI * 2)
    ctx.fill()
    drawStar(ctx, sx, sy, 4, Math.min(w, h) * 0.075 * pulse, Math.min(w, h) * 0.02, '#FEF08A')
  }

  // 3. Ground
  if (recipe.groundColor) {
    ctx.fillStyle = recipe.groundColor
    ctx.fillRect(0, h * 0.72, w, h * 0.28)
  }

  // 4. Houses
  if (recipe.hasHouses) {
    ;[0.15, 0.34, 0.72, 0.88].forEach((px, idx) => {
      const hw = w * 0.12
      const hh = h * (idx % 2 === 0 ? 0.2 : 0.16)
      const hx = w * px - hw / 2
      const hy = h * 0.73 - hh
      ctx.fillStyle = idx % 2 === 0 ? '#7c2d12' : '#334155'
      ctx.fillRect(hx, hy, hw, hh)
      ctx.fillStyle = '#F5F2EA'
      ctx.beginPath()
      ctx.moveTo(hx - hw * 0.08, hy)
      ctx.lineTo(hx + hw / 2, hy - hh * 0.5)
      ctx.lineTo(hx + hw * 1.08, hy)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#fde047'
      ctx.fillRect(hx + hw * 0.22, hy + hh * 0.3, hw * 0.22, hh * 0.28)
      ctx.fillRect(hx + hw * 0.56, hy + hh * 0.3, hw * 0.22, hh * 0.28)
    })
  }

  // 5. Fireplace & Tree
  if (recipe.hasFireplace) {
    drawFireplace(ctx, w * 0.32, h * 0.82, w * 0.25, h * 0.5, t)
  }
  if (recipe.hasTree) {
    const tx = recipe.hasFireplace ? w * 0.76 : w * 0.5
    drawChristmasTree(ctx, tx, h * 0.84, h * 0.58, t, true)
  }

  // 6. Special Centerpieces
  if (recipe.hasCarousel) {
    drawCarousel(ctx, w * 0.5, h * 0.82, Math.min(w, h) * 0.55, t)
  }
  if (recipe.hasSnowGlobe) {
    drawSnowGlobe(ctx, w * 0.5, h * 0.48, Math.min(w, h) * 0.3, t)
  }

  // 7. Moving Sleigh & Train
  if (recipe.hasSleigh) {
    const sx = ((t * 130) % (w + 460)) - 230
    drawFlyingSleigh(ctx, sx, h * 0.24 + Math.sin(t * 2) * 18, scaleBase, t)
  }
  if (recipe.hasTrain) {
    const tx = ((t * 115) % (w + 420)) - 210
    drawChristmasTrain(ctx, tx, h * 0.88, scaleBase, t)
  }

  // 8. Characters
  const charSlots = [0.22, 0.5, 0.78]
  recipe.characters.forEach((char, i) => {
    const cx = w * (charSlots[i % charSlots.length])
    const cy = h * 0.86
    switch (char) {
      case 'santa':
        drawSantaCharacter(ctx, cx, cy, scaleBase * 0.95, t)
        break
      case 'snowman':
        drawSnowmanCharacter(ctx, cx, cy, scaleBase * 0.9, t)
        break
      case 'elf-green':
        drawElfCharacter(ctx, cx, cy, scaleBase * 0.95, t, '#164B36')
        break
      case 'elf-red':
        drawElfCharacter(ctx, cx, cy, scaleBase * 0.95, t + 0.7, '#B83232')
        break
      case 'penguin':
        drawPenguinCharacter(ctx, cx, cy, scaleBase * 0.95, t)
        break
      case 'nutcracker':
        drawNutcracker(ctx, cx, cy, scaleBase * 0.95, t)
        break
      case 'angel':
        drawAngel(ctx, cx, h * 0.5, scaleBase, t)
        break
      case 'deer':
        drawDeer(ctx, cx, cy, scaleBase * 1.1, t)
        break
    }
  })

  // Extra festive gifts if cozy & no characters
  if (recipe.characters.length === 0 && recipe.hasFireplace) {
    drawGiftBox(ctx, w * 0.52, h * 0.76, 48, 42, '#B83232', '#D9B66F')
    drawGiftBox(ctx, w * 0.57, h * 0.78, 38, 34, '#D9B66F', '#164B36')
  }

  // 9. String Lights, Sparkles & Snow
  if (recipe.hasStringLights) {
    drawStringLights(ctx, w, h * 0.06, t, 18)
  }
  if (recipe.hasSparkles) {
    drawMagicalSparkles(ctx, w, h, t, 18)
  }
  if (recipe.hasSnow) {
    drawSnowfall(ctx, w, h, t, 85, 1)
  }

  // Subtle decorative border glow for Cozy scenes
  if (sceneId.startsWith('cozy-')) {
    ctx.strokeStyle = 'rgba(217, 182, 111, 0.14)'
    ctx.lineWidth = 6
    drawRoundedRect(ctx, 10, 10, w - 20, h - 20, 12)
    ctx.stroke()
  }
}
