import { drawChristmasTrain, drawDeer, drawElfCharacter, drawMagicalSparkles } from './characterHelpers'
import {
  drawChristmasTree,
  drawFlyingSleigh,
  drawMoon,
  drawRoundedRect,
  drawSantaCharacter,
  drawSkyGradient,
  drawSnowfall,
  drawStar,
  drawTwinklingStars,
} from './drawHelpers'

const UNIQUE_IDS = new Set([
  'cozy-mantle-microworld',
  'cozy-popup-storybook',
  'cozy-greenhouse-conservatory',
  'cozy-attic-lookout',
  'decorations-clockmaker-automaton',
  'decorations-musicbox-workbench',
  'villages-treehouse-bakery',
  'villages-ice-canyon-express',
  'villages-lantern-river',
  'santa-catching-north-star',
  'santa-hot-air-balloon',
  'winter-constellation-tree',
  'winter-woodland-solstice',
  'winter-starlight-rink',
  'traditional-stained-glass-dusk',
])

export function isUniqueSceneId(sceneId: string): boolean {
  return UNIQUE_IDS.has(sceneId)
}

function drawGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  teeth: number,
  angle: number,
  color: string,
) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(angle)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.fill()

  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2
    ctx.save()
    ctx.rotate(a)
    ctx.fillRect(-radius * 0.14, -radius * 1.22, radius * 0.28, radius * 0.3)
    ctx.restore()
  }

  ctx.fillStyle = '#18120c'
  ctx.beginPath()
  ctx.arc(0, 0, radius * 0.35, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export function renderUniqueScene2D(
  sceneId: string,
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const s = Math.min(w, h) / 720

  switch (sceneId) {
    // 1. Mantle Micro-World
    case 'cozy-mantle-microworld': {
      drawSkyGradient(ctx, w, h, '#2d160e', '#140906')
      // Massive stone fireplace arch
      ctx.fillStyle = '#44403c'
      drawRoundedRect(ctx, w * 0.15, h * 0.08, w * 0.7, h * 0.92, 14)
      ctx.fill()
      // Main roaring fire at bottom
      const fireGrad = ctx.createRadialGradient(w * 0.5, h * 0.85, 20, w * 0.5, h * 0.82, w * 0.35)
      fireGrad.addColorStop(0, 'rgba(253, 224, 71, 0.9)')
      fireGrad.addColorStop(0.5, 'rgba(234, 88, 12, 0.55)')
      fireGrad.addColorStop(1, 'rgba(234, 88, 12, 0)')
      ctx.fillStyle = fireGrad
      ctx.fillRect(w * 0.25, h * 0.62, w * 0.5, h * 0.38)
      // Recessed stone niche housing miniature snowy village!
      ctx.save()
      drawRoundedRect(ctx, w * 0.28, h * 0.18, w * 0.44, h * 0.36, 16)
      ctx.clip()
      drawSkyGradient(ctx, w, h, '#091124', '#1e3a5f')
      drawTwinklingStars(ctx, w, h, t, 25, 0.45)
      ctx.fillStyle = '#e2e8f0'
      ctx.fillRect(w * 0.28, h * 0.44, w * 0.44, h * 0.12)
      // Miniature glowing cottages & bridge
      ;[0.35, 0.48, 0.62].forEach((px, i) => {
        ctx.fillStyle = '#7c2d12'
        ctx.fillRect(w * px - 22, h * 0.37, 44, 52)
        ctx.fillStyle = '#F5F2EA'
        ctx.beginPath()
        ctx.moveTo(w * px - 28, h * 0.37)
        ctx.lineTo(w * px, h * 0.31)
        ctx.lineTo(w * px + 28, h * 0.37)
        ctx.fill()
        ctx.fillStyle = `rgba(253, 224, 71, ${0.7 + 0.3 * Math.sin(t * 3 + i)})`
        ctx.fillRect(w * px - 8, h * 0.4, 16, 16)
      })
      drawSnowfall(ctx, w, h, t, 30, 0.7)
      ctx.restore()
      ctx.strokeStyle = '#D9B66F'
      ctx.lineWidth = 4
      drawRoundedRect(ctx, w * 0.28, h * 0.18, w * 0.44, h * 0.36, 16)
      ctx.stroke()
      return
    }

    // 2. Pop-Up Storybook Village
    case 'cozy-popup-storybook': {
      drawSkyGradient(ctx, w, h, '#26140c', '#120804')
      // Warm candle glow on wooden desk
      const deskGlow = ctx.createRadialGradient(w * 0.5, h * 0.55, 30, w * 0.5, h * 0.55, w * 0.45)
      deskGlow.addColorStop(0, 'rgba(217, 182, 111, 0.32)')
      deskGlow.addColorStop(1, 'rgba(217, 182, 111, 0)')
      ctx.fillStyle = deskGlow
      ctx.fillRect(0, 0, w, h)
      // Leather book cover & open parchment pages
      ctx.fillStyle = '#7f1d1d'
      drawRoundedRect(ctx, w * 0.12, h * 0.54, w * 0.76, h * 0.32, 14)
      ctx.fill()
      ctx.fillStyle = '#fef3c7'
      drawRoundedRect(ctx, w * 0.15, h * 0.52, w * 0.34, h * 0.3, 8)
      ctx.fill()
      drawRoundedRect(ctx, w * 0.51, h * 0.52, w * 0.34, h * 0.3, 8)
      ctx.fill()
      // Pop-up papercraft cottages & trees rising from the pages
      drawChristmasTree(ctx, w * 0.32, h * 0.58, h * 0.36, t, false)
      drawChristmasTree(ctx, w * 0.68, h * 0.58, h * 0.34, t, false)
      // Paper train circling the book crease
      const trainX = w * 0.5 + Math.sin(t * 1.4) * (w * 0.22)
      drawChristmasTrain(ctx, trainX, h * 0.66, s * 0.6, t)
      drawMagicalSparkles(ctx, w, h, t, 20)
      return
    }

    // 3. Greenhouse Conservatory Christmas
    case 'cozy-greenhouse-conservatory': {
      drawSkyGradient(ctx, w, h, '#08121f', '#102438')
      drawTwinklingStars(ctx, w, h, t, 45, 0.5)
      // Arched iron greenhouse glass ribs
      ctx.strokeStyle = '#334155'
      ctx.lineWidth = 6
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath()
        ctx.moveTo(w * (i / 6), h * 0.12)
        ctx.lineTo(w * (i / 6), h * 0.86)
        ctx.stroke()
      }
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.35, w * 0.42, Math.PI, 0)
      ctx.stroke()
      // Lush tropical & pine leaves + terracotta pots
      ;[0.22, 0.36, 0.66, 0.8].forEach((px, idx) => {
        ctx.fillStyle = '#164B36'
        ctx.beginPath()
        ctx.ellipse(w * px, h * 0.72, 34 * s, 68 * s, (idx % 2 === 0 ? -0.2 : 0.2), 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#9a3412'
        ctx.fillRect(w * px - 22 * s, h * 0.78, 44 * s, 40 * s)
      })
      drawChristmasTree(ctx, w * 0.5, h * 0.84, h * 0.52, t, true)
      drawSnowfall(ctx, w, h, t, 60, 0.8)
      return
    }

    // 4. Attic Window Lookout
    case 'cozy-attic-lookout': {
      drawSkyGradient(ctx, w, h, '#1e1b2e', '#0f172a')
      // Slanted attic rafters
      ctx.fillStyle = '#291a12'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(w * 0.32, 0)
      ctx.lineTo(0, h * 0.6)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(w, 0)
      ctx.lineTo(w * 0.68, 0)
      ctx.lineTo(w, h * 0.6)
      ctx.closePath()
      ctx.fill()
      // Large circular attic window looking at giant moon & sleigh
      ctx.save()
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.46, Math.min(w, h) * 0.34, 0, Math.PI * 2)
      ctx.clip()
      drawSkyGradient(ctx, w, h, '#070d19', '#1e3a5f')
      drawTwinklingStars(ctx, w, h, t, 40, 0.7)
      drawMoon(ctx, w * 0.5, h * 0.42, Math.min(w, h) * 0.16, t)
      const sx = ((t * 110) % (w * 0.8)) + w * 0.1
      drawFlyingSleigh(ctx, sx, h * 0.4 + Math.sin(t * 2) * 14, s * 0.75, t)
      drawSnowfall(ctx, w, h, t, 45, 0.9)
      ctx.restore()
      ctx.strokeStyle = '#78350f'
      ctx.lineWidth = 10
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.46, Math.min(w, h) * 0.34, 0, Math.PI * 2)
      ctx.stroke()
      return
    }

    // 5. Clockmaker's Winter Automaton
    case 'decorations-clockmaker-automaton': {
      drawSkyGradient(ctx, w, h, '#1c1209', '#0c0805')
      // Exposed rotating brass gears
      drawGear(ctx, w * 0.25, h * 0.35, 88 * s, 12, t * 0.6, '#b45309')
      drawGear(ctx, w * 0.41, h * 0.28, 56 * s, 10, -t * 0.95, '#D9B66F')
      drawGear(ctx, w * 0.74, h * 0.38, 95 * s, 14, -t * 0.5, '#d97706')
      // Swinging brass pendulum
      const swing = Math.sin(t * 2.4) * 0.32
      ctx.save()
      ctx.translate(w * 0.5, h * 0.25)
      ctx.rotate(swing)
      ctx.strokeStyle = '#D9B66F'
      ctx.lineWidth = 6 * s
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(0, h * 0.52)
      ctx.stroke()
      ctx.fillStyle = '#fbbf24'
      ctx.beginPath()
      ctx.arc(0, h * 0.54, 34 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      // Miniature brass ice rink diorama in center
      ctx.fillStyle = '#0f172a'
      drawRoundedRect(ctx, w * 0.32, h * 0.44, w * 0.36, h * 0.32, 18)
      ctx.fill()
      ctx.strokeStyle = '#D9B66F'
      ctx.lineWidth = 5
      ctx.stroke()
      drawChristmasTree(ctx, w * 0.5, h * 0.72, h * 0.24, t, false)
      drawMagicalSparkles(ctx, w, h, t, 14)
      return
    }

    // 6. Music Box Toymaker's Workbench
    case 'decorations-musicbox-workbench': {
      drawSkyGradient(ctx, w, h, '#271411', '#120807')
      ctx.fillStyle = '#451a03'
      ctx.fillRect(0, h * 0.72, w, h * 0.28)
      // Ornate open music box
      ctx.fillStyle = '#B83232'
      drawRoundedRect(ctx, w * 0.34, h * 0.52, w * 0.32, h * 0.22, 10)
      ctx.fill()
      ctx.strokeStyle = '#D9B66F'
      ctx.lineWidth = 4
      ctx.stroke()
      // Open lid
      ctx.fillStyle = '#991b1b'
      drawRoundedRect(ctx, w * 0.36, h * 0.3, w * 0.28, h * 0.2, 8)
      ctx.fill()
      // Floating musical notes & stardust rising
      for (let n = 0; n < 9; n++) {
        const age = (t * 0.6 + n * 0.35) % 2.4
        const nx = w * 0.5 + Math.sin(t * 2 + n) * 110 * s
        const ny = h * 0.52 - age * 140 * s
        const alpha = Math.max(0, 1 - age / 2.4)
        ctx.fillStyle = `rgba(253, 224, 71, ${alpha})`
        ctx.beginPath()
        ctx.arc(nx, ny, 7 * s, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillRect(nx + 4 * s, ny - 22 * s, 3 * s, 22 * s)
      }
      drawElfCharacter(ctx, w * 0.2, h * 0.76, s * 0.9, t, '#164B36')
      drawElfCharacter(ctx, w * 0.8, h * 0.76, s * 0.9, t + 1, '#B83232')
      return
    }

    // 7. Midnight Forest Treehouse Bakery
    case 'villages-treehouse-bakery': {
      drawSkyGradient(ctx, w, h, '#091220', '#16293d')
      drawTwinklingStars(ctx, w, h, t, 45, 0.55)
      ctx.fillStyle = '#e2e8f0'
      ctx.fillRect(0, h * 0.74, w, h * 0.26)
      // Giant tree trunk bakery
      ctx.fillStyle = '#5c3a21'
      ctx.fillRect(w * 0.38, h * 0.24, w * 0.24, h * 0.54)
      // Pine canopy on top
      drawChristmasTree(ctx, w * 0.5, h * 0.42, h * 0.42, t, false)
      // Round glowing bakery door & sign
      ctx.fillStyle = '#fef08a'
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.64, 48 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#78350f'
      ctx.lineWidth = 6 * s
      ctx.stroke()
      drawElfCharacter(ctx, w * 0.28, h * 0.78, s * 0.85, t, '#B83232')
      drawSnowfall(ctx, w, h, t, 75, 0.9)
      return
    }

    // 8. Polar Express Ice Canyon
    case 'villages-ice-canyon-express': {
      drawSkyGradient(ctx, w, h, '#06101f', '#0f294a')
      drawTwinklingStars(ctx, w, h, t, 55, 0.55)
      drawMoon(ctx, w * 0.2, h * 0.2, 54 * s, t)
      // Towering blue ice cliffs
      ctx.fillStyle = '#1e3a5f'
      ctx.beginPath()
      ctx.moveTo(0, h)
      ctx.lineTo(0, h * 0.28)
      ctx.lineTo(w * 0.28, h * 0.45)
      ctx.lineTo(w * 0.36, h)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(w, h)
      ctx.lineTo(w, h * 0.24)
      ctx.lineTo(w * 0.72, h * 0.45)
      ctx.lineTo(w * 0.64, h)
      ctx.closePath()
      ctx.fill()
      // Tall stone viaduct bridge spanning canyon
      ctx.fillStyle = '#334155'
      ctx.fillRect(0, h * 0.58, w, h * 0.08)
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(w * (0.08 + i * 0.16), h * 0.66, 26 * s, h * 0.34)
      }
      const tx = ((t * 140) % (w + 420)) - 210
      drawChristmasTrain(ctx, tx, h * 0.58, s * 0.9, t)
      drawSnowfall(ctx, w, h, t, 80, 1)
      return
    }

    // 9. Floating Lantern River
    case 'villages-lantern-river': {
      drawSkyGradient(ctx, w, h, '#070e1c', '#132440')
      drawTwinklingStars(ctx, w, h, t, 50, 0.48)
      // Snow banks
      ctx.fillStyle = '#cbd5e1'
      ctx.fillRect(0, h * 0.48, w, h * 0.52)
      // Deep reflective river
      const riverGrad = ctx.createLinearGradient(0, h * 0.52, 0, h)
      riverGrad.addColorStop(0, '#0f172a')
      riverGrad.addColorStop(1, '#1e3a5f')
      ctx.fillStyle = riverGrad
      ctx.beginPath()
      ctx.moveTo(w * 0.32, h * 0.48)
      ctx.lineTo(w * 0.68, h * 0.48)
      ctx.lineTo(w * 0.95, h)
      ctx.lineTo(w * 0.05, h)
      ctx.closePath()
      ctx.fill()
      // Floating warm lanterns on water & sky
      for (let i = 0; i < 12; i++) {
        const lx = w * (0.2 + ((i * 73) % 60) / 100) + Math.sin(t + i) * 14
        const ly = h * (0.18 + ((i * 41) % 65) / 100) - ((t * 18 + i * 20) % (h * 0.15))
        ctx.fillStyle = 'rgba(251, 191, 36, 0.28)'
        ctx.beginPath()
        ctx.arc(lx, ly, 22 * s, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#f59e0b'
        drawRoundedRect(ctx, lx - 8 * s, ly - 11 * s, 16 * s, 22 * s, 4)
        ctx.fill()
      }
      drawSnowfall(ctx, w, h, t, 55, 0.7)
      return
    }

    // 10. Catching the North Star
    case 'santa-catching-north-star': {
      drawSkyGradient(ctx, w, h, '#050814', '#172554')
      drawTwinklingStars(ctx, w, h, t, 80, 0.9)
      // Giant Golden Crescent Moon
      ctx.fillStyle = '#fde047'
      ctx.beginPath()
      ctx.arc(w * 0.34, h * 0.5, 130 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#0e1736'
      ctx.beginPath()
      ctx.arc(w * 0.39, h * 0.46, 115 * s, 0, Math.PI * 2)
      ctx.fill()
      // Radiant North Star bobbing
      const starX = w * 0.72 + Math.cos(t * 1.4) * 28
      const starY = h * 0.32 + Math.sin(t * 1.9) * 22
      const glow = ctx.createRadialGradient(starX, starY, 4, starX, starY, 90 * s)
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.9)')
      glow.addColorStop(1, 'rgba(254, 240, 138, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(starX, starY, 90 * s, 0, Math.PI * 2)
      ctx.fill()
      drawStar(ctx, starX, starY, 4, 34 * s, 11 * s, '#FEF08A')
      drawElfCharacter(ctx, w * 0.3, h * 0.64, s * 0.75, t, '#B83232')
      return
    }

    // 11. Santa's Hot Air Balloon
    case 'santa-hot-air-balloon': {
      drawSkyGradient(ctx, w, h, '#0b1324', '#1e3a5f')
      drawTwinklingStars(ctx, w, h, t, 55, 0.65)
      drawMoon(ctx, w * 0.82, h * 0.2, 55 * s, t)
      // Snowy mountain peaks
      ctx.fillStyle = '#cbd5e1'
      ctx.beginPath()
      ctx.moveTo(0, h)
      ctx.lineTo(w * 0.25, h * 0.62)
      ctx.lineTo(w * 0.52, h * 0.85)
      ctx.lineTo(w * 0.78, h * 0.58)
      ctx.lineTo(w, h * 0.88)
      ctx.lineTo(w, h)
      ctx.closePath()
      ctx.fill()
      // Drifting Hot Air Balloon
      const bx = w * 0.5 + Math.sin(t * 0.6) * (w * 0.14)
      const by = h * 0.36 + Math.cos(t * 1.2) * 18
      ctx.fillStyle = '#B83232'
      ctx.beginPath()
      ctx.arc(bx, by, 88 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#D9B66F'
      ctx.beginPath()
      ctx.ellipse(bx, by, 38 * s, 88 * s, 0, 0, Math.PI * 2)
      ctx.fill()
      // Basket & Burner flame
      ctx.fillStyle = '#f59e0b'
      ctx.beginPath()
      ctx.arc(bx, by + 106 * s, 10 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#78350f'
      drawRoundedRect(ctx, bx - 26 * s, by + 120 * s, 52 * s, 34 * s, 6)
      ctx.fill()
      drawSnowfall(ctx, w, h, t, 65, 0.85)
      return
    }

    // 12. Constellation Tree
    case 'winter-constellation-tree': {
      drawSkyGradient(ctx, w, h, '#040711', '#0f172a')
      drawTwinklingStars(ctx, w, h, t, 90, 0.82)
      // Constellation lines forming a giant Christmas tree in the sky
      const pts: [number, number][] = [
        [0.5, 0.14],
        [0.42, 0.32],
        [0.58, 0.32],
        [0.35, 0.5],
        [0.65, 0.5],
        [0.28, 0.68],
        [0.72, 0.68],
      ]
      ctx.strokeStyle = `rgba(217, 182, 111, ${0.45 + 0.25 * Math.sin(t * 1.8)})`
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(w * pts[0][0], h * pts[0][1])
      ctx.lineTo(w * pts[2][0], h * pts[2][1])
      ctx.lineTo(w * pts[1][0], h * pts[1][1])
      ctx.lineTo(w * pts[4][0], h * pts[4][1])
      ctx.lineTo(w * pts[3][0], h * pts[3][1])
      ctx.lineTo(w * pts[6][0], h * pts[6][1])
      ctx.lineTo(w * pts[5][0], h * pts[5][1])
      ctx.closePath()
      ctx.stroke()
      pts.forEach(([px, py], i) => {
        drawStar(ctx, w * px, h * py, 4, (i === 0 ? 18 : 9) * s, 4 * s, '#FEF08A')
      })
      // Sleeping mountain ridge
      ctx.fillStyle = '#1e293b'
      ctx.fillRect(0, h * 0.78, w, h * 0.22)
      return
    }

    // 13. Woodland Solstice Gathering
    case 'winter-woodland-solstice': {
      drawSkyGradient(ctx, w, h, '#0a1622', '#164B36')
      drawTwinklingStars(ctx, w, h, t, 45, 0.5)
      ctx.fillStyle = '#d1fae5'
      ctx.fillRect(0, h * 0.72, w, h * 0.28)
      drawChristmasTree(ctx, w * 0.5, h * 0.76, h * 0.58, t, false)
      drawDeer(ctx, w * 0.24, h * 0.82, s * 1.15, t)
      // Little woodland fox
      ctx.fillStyle = '#ea580c'
      ctx.beginPath()
      ctx.ellipse(w * 0.74, h * 0.8, 28 * s, 18 * s, 0, 0, Math.PI * 2)
      ctx.arc(w * 0.71, h * 0.75, 14 * s, 0, Math.PI * 2)
      ctx.fill()
      drawMagicalSparkles(ctx, w, h, t, 22)
      drawSnowfall(ctx, w, h, t, 55, 0.8)
      return
    }

    // 14. Frozen Starlight Ice Rink
    case 'winter-starlight-rink': {
      drawSkyGradient(ctx, w, h, '#091124', '#164B36')
      drawTwinklingStars(ctx, w, h, t, 50, 0.55)
      // Mirror ice lake
      const iceGrad = ctx.createLinearGradient(0, h * 0.62, 0, h)
      iceGrad.addColorStop(0, '#38bdf8')
      iceGrad.addColorStop(1, '#0284c7')
      ctx.fillStyle = iceGrad
      ctx.fillRect(0, h * 0.62, w, h * 0.38)
      // Gliding skaters leaving curved trails
      const sx1 = w * 0.5 + Math.cos(t * 1.1) * (w * 0.25)
      const sy1 = h * 0.78 + Math.sin(t * 2.2) * (h * 0.06)
      ctx.strokeStyle = 'rgba(245, 242, 234, 0.55)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.ellipse(w * 0.5, h * 0.78, w * 0.26, h * 0.07, 0, 0, Math.PI * 2)
      ctx.stroke()
      drawSantaCharacter(ctx, sx1, sy1, s * 0.7, t)
      drawSnowfall(ctx, w, h, t, 75, 0.9)
      return
    }

    // 15. Gothic Stained-Glass Dusk-to-Night
    case 'traditional-stained-glass-dusk': {
      // Smoothly cycles between warm sunset amber and deep indigo night
      const nightFactor = 0.5 + 0.5 * Math.sin(t * 0.5)
      drawSkyGradient(ctx, w, h, '#090d1a', nightFactor > 0.5 ? '#1e1b4b' : '#7c2d12')
      // Giant Gothic Rose Window
      const cx = w * 0.5
      const cy = h * 0.48
      const rad = Math.min(w, h) * 0.36
      const segments = 12
      const colors = ['#D9B66F', '#B83232', '#164B36', '#2563eb']
      for (let i = 0; i < segments; i++) {
        const a1 = (i / segments) * Math.PI * 2 + t * 0.08
        const a2 = ((i + 1) / segments) * Math.PI * 2 + t * 0.08
        ctx.fillStyle = colors[i % colors.length]
        ctx.globalAlpha = 0.72
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.arc(cx, cy, rad, a1, a2)
        ctx.closePath()
        ctx.fill()
        ctx.globalAlpha = 1
        ctx.strokeStyle = '#0f172a'
        ctx.lineWidth = 6 * s
        ctx.stroke()
      }
      drawStar(ctx, cx, cy, 8, rad * 0.28, rad * 0.12, '#FEF08A')
      drawMagicalSparkles(ctx, w, h, t, 14)
      return
    }
  }
}
