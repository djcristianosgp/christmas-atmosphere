import { isExtraSceneId, renderExtraScene2D } from './extraScenesRenderer'
import { isPhraseSceneId, renderPhraseScene2D } from './phraseScenesRenderer'
import { isUniqueSceneId, renderUniqueScene2D } from './uniqueScenesRenderer'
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

function drawCozyRoom(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'hearth' | 'tree' | 'candles',
) {
  // Warm interior wall & wooden floor
  drawSkyGradient(ctx, w, h * 0.82, '#3b1d14', '#26130d')
  ctx.fillStyle = '#1c0e09'
  ctx.fillRect(0, h * 0.82, w, h * 0.18)

  // Rug
  ctx.fillStyle = variant === 'tree' ? '#164B36' : '#7f1d1d'
  ctx.beginPath()
  ctx.ellipse(w * 0.5, h * 0.88, w * 0.28, h * 0.06, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#D9B66F'
  ctx.lineWidth = 3
  ctx.stroke()

  // Window showing snowy night outside
  const winW = w * 0.19
  const winH = h * 0.34
  const winX = variant === 'candles' ? w * 0.405 : w * 0.1
  const winY = h * 0.16

  ctx.save()
  drawRoundedRect(ctx, winX, winY, winW, winH, 8)
  ctx.clip()
  drawSkyGradient(ctx, w, h, '#0b1324', '#1e3a5f')
  drawTwinklingStars(ctx, w, h, t, 20, 0.5)
  drawSnowfall(ctx, w, h, t, 30, 0.8)
  ctx.restore()

  // Window Frame & Mullions
  ctx.strokeStyle = '#78350f'
  ctx.lineWidth = Math.max(4, w * 0.006)
  ctx.strokeRect(winX, winY, winW, winH)
  ctx.beginPath()
  ctx.moveTo(winX + winW / 2, winY)
  ctx.lineTo(winX + winW / 2, winY + winH)
  ctx.moveTo(winX, winY + winH / 2)
  ctx.lineTo(winX + winW, winY + winH / 2)
  ctx.stroke()

  // Curtains
  ctx.fillStyle = variant === 'tree' ? '#164B36' : '#991b1b'
  ctx.fillRect(winX - w * 0.025, winY - 6, w * 0.038, winH + 22)
  ctx.fillRect(winX + winW - w * 0.013, winY - 6, w * 0.038, winH + 22)

  // String lights across top
  drawStringLights(ctx, w, h * 0.05, t, 18)

  if (variant === 'hearth') {
    drawFireplace(ctx, w * 0.5, h * 0.82, w * 0.28, h * 0.54, t)
    drawChristmasTree(ctx, w * 0.81, h * 0.83, h * 0.62, t, true)
    // Sleeping pet breathing gently by the fire
    const breath = 1 + 0.03 * Math.sin(t * 2.2)
    ctx.save()
    ctx.translate(w * 0.34, h * 0.84)
    ctx.scale(breath, breath)
    ctx.fillStyle = '#d97706'
    ctx.beginPath()
    ctx.ellipse(0, 0, w * 0.028, h * 0.024, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(w * 0.02, -h * 0.01, h * 0.018, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  } else if (variant === 'tree') {
    drawFireplace(ctx, w * 0.25, h * 0.82, w * 0.22, h * 0.48, t)
    drawChristmasTree(ctx, w * 0.62, h * 0.84, h * 0.68, t, true)
    drawSantaCharacter(ctx, w * 0.83, h * 0.85, Math.min(w, h) / 720, t)
  } else {
    // Candles on sill
    for (let c = 0; c < 3; c++) {
      const cx = w * (0.45 + c * 0.05)
      const cy = winY + winH - 2
      const ch = h * (0.06 + (c === 1 ? 0.025 : 0))
      ctx.fillStyle = c === 1 ? '#B83232' : '#F5F2EA'
      ctx.fillRect(cx - 8, cy - ch, 16, ch)
      const fPulse = 1 + 0.15 * Math.sin(t * 8 + c)
      ctx.fillStyle = '#fde047'
      ctx.beginPath()
      ctx.ellipse(cx, cy - ch - 9 * fPulse, 5, 10 * fPulse, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    drawChristmasTree(ctx, w * 0.78, h * 0.83, h * 0.6, t, true)
    drawSnowmanCharacter(ctx, w * 0.2, h * 0.84, Math.min(w, h) / 800, t)
  }
}

function drawVillageScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'alpine' | 'square' | 'lantern',
) {
  drawSkyGradient(ctx, w, h, '#0b1324', '#1e293b')
  drawTwinklingStars(ctx, w, h, t, 55, 0.58)
  drawMoon(ctx, w * 0.84, h * 0.18, Math.min(w, h) * 0.065, t)

  // Distant snowy hills
  ctx.fillStyle = '#1e3a5f'
  ctx.beginPath()
  ctx.moveTo(0, h * 0.68)
  ctx.quadraticCurveTo(w * 0.25, h * 0.56, w * 0.55, h * 0.66)
  ctx.quadraticCurveTo(w * 0.8, h * 0.58, w, h * 0.68)
  ctx.lineTo(w, h)
  ctx.lineTo(0, h)
  ctx.closePath()
  ctx.fill()

  // Snow Ground
  ctx.fillStyle = '#e2e8f0'
  ctx.fillRect(0, h * 0.7, w, h * 0.3)

  // Village Houses
  const housePositions = [0.14, 0.32, 0.68, 0.86]
  housePositions.forEach((px, idx) => {
    const hw = w * 0.13
    const hh = h * (idx % 2 === 0 ? 0.22 : 0.18)
    const hx = w * px - hw / 2
    const hy = h * 0.72 - hh

    ctx.fillStyle = idx % 2 === 0 ? '#7c2d12' : '#475569'
    ctx.fillRect(hx, hy, hw, hh)

    // Snow Roof
    ctx.fillStyle = '#F5F2EA'
    ctx.beginPath()
    ctx.moveTo(hx - hw * 0.1, hy)
    ctx.lineTo(hx + hw / 2, hy - hh * 0.55)
    ctx.lineTo(hx + hw * 1.1, hy)
    ctx.closePath()
    ctx.fill()

    // Glowing Windows
    const glow = 0.75 + 0.25 * Math.sin(t * 2 + idx)
    ctx.fillStyle = `rgba(253, 224, 71, ${glow})`
    ctx.fillRect(hx + hw * 0.18, hy + hh * 0.28, hw * 0.24, hh * 0.28)
    ctx.fillRect(hx + hw * 0.58, hy + hh * 0.28, hw * 0.24, hh * 0.28)
  })

  // Central Village Tree or Snowman
  if (variant === 'square') {
    drawChristmasTree(ctx, w * 0.5, h * 0.78, h * 0.45, t, true)
    drawSnowmanCharacter(ctx, w * 0.37, h * 0.86, Math.min(w, h) / 900, t)
  } else if (variant === 'alpine') {
    drawChristmasTree(ctx, w * 0.5, h * 0.77, h * 0.42, t, true)
    const sleighX = ((t * 95) % (w + 420)) - 210
    drawFlyingSleigh(ctx, sleighX, h * 0.22 + Math.sin(t * 1.6) * 18, Math.min(w, h) / 900, t)
  } else {
    drawChristmasTree(ctx, w * 0.5, h * 0.78, h * 0.4, t, false)
    drawSantaCharacter(ctx, w * 0.58, h * 0.86, Math.min(w, h) / 950, t)
  }

  drawStringLights(ctx, w, h * 0.12, t, 20)
  drawSnowfall(ctx, w, h, t, 95, 1)
}

function drawSantaScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'sleigh' | 'aurora' | 'gifts',
) {
  if (variant === 'gifts') {
    // Festive crimson-gold stage with waving Santa & Snowman + chugging train
    drawSkyGradient(ctx, w, h, '#7f1d1d', '#450a0a')
    drawTwinklingStars(ctx, w, h, t, 40, 0.7)
    ctx.fillStyle = '#F5F2EA'
    ctx.beginPath()
    ctx.ellipse(w * 0.5, h * 0.96, w * 0.7, h * 0.18, 0, 0, Math.PI * 2)
    ctx.fill()

    drawChristmasTree(ctx, w * 0.2, h * 0.85, h * 0.55, t, true)
    drawSantaCharacter(ctx, w * 0.5, h * 0.86, Math.min(w, h) / 620, t)
    drawSnowmanCharacter(ctx, w * 0.78, h * 0.86, Math.min(w, h) / 680, t)

    // Chugging Train across bottom
    const trainX = ((t * 120) % (w + 360)) - 180
    const ty = h * 0.9
    ctx.fillStyle = '#164B36'
    drawRoundedRect(ctx, trainX, ty - 28, 70, 28, 6)
    ctx.fill()
    ctx.fillStyle = '#D9B66F'
    ctx.fillRect(trainX + 48, ty - 42, 14, 16)
    ctx.fillStyle = '#111827'
    ctx.beginPath()
    ctx.arc(trainX + 16, ty + 2, 9, 0, Math.PI * 2)
    ctx.arc(trainX + 52, ty + 2, 9, 0, Math.PI * 2)
    ctx.fill()

    drawSnowfall(ctx, w, h, t, 70, 1)
    return
  }

  drawSkyGradient(ctx, w, h, '#09111e', '#162447')
  drawTwinklingStars(ctx, w, h, t, 60, 0.65)
  drawMoon(ctx, w * 0.5, h * 0.28, Math.min(w, h) * 0.12, t)

  if (variant === 'aurora') {
    for (let b = 0; b < 3; b++) {
      const grad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.48)
      grad.addColorStop(0, 'rgba(16, 185, 129, 0)')
      grad.addColorStop(0.5, b % 2 === 0 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(56, 189, 248, 0.22)')
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.moveTo(0, h * 0.35)
      for (let x = 0; x <= w; x += 40) {
        const y = h * (0.2 + b * 0.06) + Math.sin(x * 0.005 + t * 1.1 + b) * 35
        ctx.lineTo(x, y)
      }
      ctx.lineTo(w, h * 0.5)
      ctx.lineTo(0, h * 0.5)
      ctx.closePath()
      ctx.fill()
    }
  }

  // Snow Ground + Pine Silhouettes
  ctx.fillStyle = '#e2e8f0'
  ctx.fillRect(0, h * 0.72, w, h * 0.28)
  drawChristmasTree(ctx, w * 0.14, h * 0.76, h * 0.32, t, false)
  drawChristmasTree(ctx, w * 0.86, h * 0.78, h * 0.36, t, false)
  drawSnowmanCharacter(ctx, w * 0.34, h * 0.84, Math.min(w, h) / 760, t)

  // Flying Sleigh & Reindeer
  const sleighX = ((t * 140) % (w + 460)) - 230
  const sleighY = h * 0.28 + Math.sin(t * 2) * 22
  drawFlyingSleigh(ctx, sleighX, sleighY, Math.min(w, h) / 700, t)

  drawSnowfall(ctx, w, h, t, 85, 1.1)
}

function drawDecorationsScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'ornaments' | 'wreath' | 'bokeh',
) {
  drawSkyGradient(ctx, w, h, '#101827', variant === 'wreath' ? '#164B36' : '#1e1b2e')
  drawTwinklingStars(ctx, w, h, t, 35, 0.9)

  if (variant === 'ornaments') {
    const balls = [
      { x: 0.2, len: 0.32, r: 0.065, color: '#D9B66F' },
      { x: 0.4, len: 0.46, r: 0.08, color: '#B83232' },
      { x: 0.62, len: 0.36, r: 0.07, color: '#164B36' },
      { x: 0.82, len: 0.44, r: 0.065, color: '#D9B66F' },
    ]
    balls.forEach((b, idx) => {
      const sway = Math.sin(t * 1.5 + idx) * 14
      const bx = w * b.x + sway
      const by = h * b.len
      const rad = Math.min(w, h) * b.r

      ctx.strokeStyle = 'rgba(217, 182, 111, 0.6)'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(w * b.x, 0)
      ctx.lineTo(bx, by - rad)
      ctx.stroke()

      const grad = ctx.createRadialGradient(bx - rad * 0.3, by - rad * 0.3, rad * 0.1, bx, by, rad)
      grad.addColorStop(0, '#F5F2EA')
      grad.addColorStop(0.35, b.color)
      grad.addColorStop(1, '#101827')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(bx, by, rad, 0, Math.PI * 2)
      ctx.fill()
    })
  } else if (variant === 'wreath') {
    const cx = w * 0.5
    const cy = h * 0.48
    const rad = Math.min(w, h) * 0.24
    ctx.strokeStyle = '#14532d'
    ctx.lineWidth = rad * 0.36
    ctx.beginPath()
    ctx.arc(cx, cy, rad, 0, Math.PI * 2)
    ctx.stroke()

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + t * 0.15
      const lx = cx + Math.cos(a) * rad
      const ly = cy + Math.sin(a) * rad
      const on = Math.sin(t * 3 + i) > -0.2
      ctx.fillStyle = i % 2 === 0 ? '#D9B66F' : '#B83232'
      ctx.globalAlpha = on ? 1 : 0.4
      ctx.beginPath()
      ctx.arc(lx, ly, rad * 0.08, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1
    }
    drawGiftBox(ctx, cx - rad * 0.4, h * 0.78, rad * 0.4, rad * 0.3, '#B83232', '#D9B66F')
    drawGiftBox(ctx, cx + rad * 0.05, h * 0.8, rad * 0.36, rad * 0.28, '#D9B66F', '#B83232')
  } else {
    // Warm bokeh garland
    for (let i = 0; i < 28; i++) {
      const bx = ((i * 173 + 40) % 1000) / 1000 * w
      const by = ((i * 251 + 60) % 1000) / 1000 * h
      const r = (18 + (i % 5) * 14) * (w / 1280)
      const alpha = 0.15 + 0.25 * Math.abs(Math.sin(t * 1.4 + i))
      ctx.fillStyle = i % 3 === 0 ? `rgba(184, 50, 50, ${alpha})` : `rgba(217, 182, 111, ${alpha})`
      ctx.beginPath()
      ctx.arc(bx, by, r, 0, Math.PI * 2)
      ctx.fill()
    }
    drawStringLights(ctx, w, h * 0.14, t, 18)
    drawStringLights(ctx, w, h * 0.36, t + 1, 14)
  }

  drawSnowfall(ctx, w, h, t, 50, 0.7)
}

function drawWinterScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'forest' | 'aurora' | 'lake',
) {
  drawSkyGradient(ctx, w, h, '#091526', '#1e3a5f')
  drawTwinklingStars(ctx, w, h, t, 65, 0.6)
  drawMoon(ctx, w * 0.78, h * 0.2, Math.min(w, h) * 0.07, t)

  if (variant === 'aurora') {
    const grad = ctx.createLinearGradient(0, h * 0.06, 0, h * 0.45)
    grad.addColorStop(0, 'rgba(34, 197, 94, 0)')
    grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.32)')
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.moveTo(0, h * 0.3)
    for (let x = 0; x <= w; x += 32) {
      ctx.lineTo(x, h * 0.22 + Math.sin(x * 0.006 + t * 1.2) * 38)
    }
    ctx.lineTo(w, h * 0.48)
    ctx.lineTo(0, h * 0.48)
    ctx.closePath()
    ctx.fill()
  }

  ctx.fillStyle = variant === 'lake' ? '#1e3a5f' : '#e2e8f0'
  ctx.fillRect(0, h * 0.7, w, h * 0.3)

  drawChristmasTree(ctx, w * 0.16, h * 0.76, h * 0.42, t, false)
  drawChristmasTree(ctx, w * 0.84, h * 0.78, h * 0.46, t, false)
  drawSnowmanCharacter(ctx, w * 0.5, h * 0.86, Math.min(w, h) / 720, t)

  drawSnowfall(ctx, w, h, t, 100, 1)
}

function drawTraditionalScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  variant: 'star' | 'nativity' | 'candles',
) {
  drawSkyGradient(ctx, w, h, '#070d19', '#162447')
  drawTwinklingStars(ctx, w, h, t, 70, 0.68)

  if (variant === 'candles') {
    const cx = w * 0.5
    const baseY = h * 0.78
    const colors = ['#7e22ce', '#7e22ce', '#ec4899', '#F5F2EA']
    for (let i = 0; i < 4; i++) {
      const x = cx + (i - 1.5) * (w * 0.12)
      const ch = h * (0.28 + (i % 2) * 0.05)
      ctx.fillStyle = colors[i]
      drawRoundedRect(ctx, x - 20, baseY - ch, 40, ch, 6)
      ctx.fill()

      const flicker = 1 + 0.14 * Math.sin(t * 7 + i * 1.7)
      const glow = ctx.createRadialGradient(x, baseY - ch - 18, 2, x, baseY - ch - 18, 65 * flicker)
      glow.addColorStop(0, 'rgba(253, 224, 71, 0.75)')
      glow.addColorStop(1, 'rgba(253, 224, 71, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(x, baseY - ch - 18, 65 * flicker, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#fde047'
      ctx.beginPath()
      ctx.ellipse(x, baseY - ch - 16, 8, 16 * flicker, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    return
  }

  // Radiant Star of Bethlehem
  const sx = w * 0.5
  const sy = h * 0.24
  const pulse = 1 + 0.1 * Math.sin(t * 2)
  const rayGlow = ctx.createRadialGradient(sx, sy, 5, sx, sy, Math.min(w, h) * 0.35 * pulse)
  rayGlow.addColorStop(0, 'rgba(253, 224, 71, 0.9)')
  rayGlow.addColorStop(0.4, 'rgba(217, 182, 111, 0.25)')
  rayGlow.addColorStop(1, 'rgba(217, 182, 111, 0)')
  ctx.fillStyle = rayGlow
  ctx.beginPath()
  ctx.arc(sx, sy, Math.min(w, h) * 0.35 * pulse, 0, Math.PI * 2)
  ctx.fill()

  drawStar(ctx, sx, sy, 4, Math.min(w, h) * 0.08 * pulse, Math.min(w, h) * 0.02, '#FEF08A')

  // Hills & Nativity Silhouette
  ctx.fillStyle = '#0f172a'
  ctx.beginPath()
  ctx.moveTo(0, h * 0.78)
  ctx.quadraticCurveTo(w * 0.5, h * 0.64, w, h * 0.78)
  ctx.lineTo(w, h)
  ctx.lineTo(0, h)
  ctx.closePath()
  ctx.fill()

  if (variant === 'nativity') {
    const mx = w * 0.5
    const my = h * 0.72
    ctx.strokeStyle = '#D9B66F'
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(mx - w * 0.08, my)
    ctx.lineTo(mx, my - h * 0.16)
    ctx.lineTo(mx + w * 0.08, my)
    ctx.stroke()
  }
}

export function renderScene2D(
  sceneId: string,
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  if (isPhraseSceneId(sceneId)) {
    return renderPhraseScene2D(sceneId, ctx, w, h, t)
  }
  if (isUniqueSceneId(sceneId)) {
    return renderUniqueScene2D(sceneId, ctx, w, h, t)
  }
  if (isExtraSceneId(sceneId)) {
    return renderExtraScene2D(sceneId, ctx, w, h, t)
  }
  switch (sceneId) {
    case 'cozy-fireplace-hearth':
      return drawCozyRoom(ctx, w, h, t, 'hearth')
    case 'cozy-pine-tree-glow':
      return drawCozyRoom(ctx, w, h, t, 'tree')
    case 'cozy-candlelight-window':
      return drawCozyRoom(ctx, w, h, t, 'candles')
    case 'villages-alpine-lights':
      return drawVillageScene(ctx, w, h, t, 'alpine')
    case 'villages-snowy-square':
      return drawVillageScene(ctx, w, h, t, 'square')
    case 'villages-lantern-street':
      return drawVillageScene(ctx, w, h, t, 'lantern')
    case 'santa-midnight-sleigh':
      return drawSantaScene(ctx, w, h, t, 'sleigh')
    case 'santa-reindeer-aurora':
      return drawSantaScene(ctx, w, h, t, 'aurora')
    case 'santa-golden-gifts':
      return drawSantaScene(ctx, w, h, t, 'gifts')
    case 'decorations-golden-ornaments':
      return drawDecorationsScene(ctx, w, h, t, 'ornaments')
    case 'decorations-festive-wreath':
      return drawDecorationsScene(ctx, w, h, t, 'wreath')
    case 'decorations-bokeh-garland':
      return drawDecorationsScene(ctx, w, h, t, 'bokeh')
    case 'winter-silent-snowfall':
      return drawWinterScene(ctx, w, h, t, 'forest')
    case 'winter-northern-lights':
      return drawWinterScene(ctx, w, h, t, 'aurora')
    case 'winter-frozen-lake':
      return drawWinterScene(ctx, w, h, t, 'lake')
    case 'traditional-star-of-bethlehem':
      return drawTraditionalScene(ctx, w, h, t, 'star')
    case 'traditional-nativity-glow':
      return drawTraditionalScene(ctx, w, h, t, 'nativity')
    case 'traditional-sacred-candles':
      return drawTraditionalScene(ctx, w, h, t, 'candles')
    default:
      return drawCozyRoom(ctx, w, h, t, 'hearth')
  }
}
