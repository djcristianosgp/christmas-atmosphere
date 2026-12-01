export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | number[],
) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

export function drawSkyGradient(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  topColor: string,
  bottomColor: string,
) {
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, topColor)
  grad.addColorStop(1, bottomColor)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)
}

export function drawTwinklingStars(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  count = 45,
  maxYRatio = 0.65,
) {
  for (let i = 0; i < count; i++) {
    const sx = ((i * 197 + 53) % 1000) / 1000 * w
    const sy = ((i * 313 + 29) % 1000) / 1000 * h * maxYRatio
    const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + i * 1.7))
    const r = (i % 4 === 0 ? 2.6 : 1.5) * (w / 1280)
    ctx.fillStyle = `rgba(245, 242, 234, ${twinkle.toFixed(2)})`
    ctx.beginPath()
    ctx.arc(sx, sy, Math.max(1, r), 0, Math.PI * 2)
    ctx.fill()
  }
}

export function drawMoon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  t: number,
) {
  const pulse = 1 + 0.03 * Math.sin(t * 1.2)
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 2.4 * pulse)
  glow.addColorStop(0, 'rgba(245, 242, 234, 0.35)')
  glow.addColorStop(1, 'rgba(245, 242, 234, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(cx, cy, radius * 2.4 * pulse, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = 'rgba(217, 182, 111, 0.16)'
  ctx.beginPath()
  ctx.arc(cx - radius * 0.25, cy - radius * 0.15, radius * 0.22, 0, Math.PI * 2)
  ctx.arc(cx + radius * 0.3, cy + radius * 0.22, radius * 0.15, 0, Math.PI * 2)
  ctx.fill()
}

export function drawSnowfall(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  count = 80,
  speed = 1,
) {
  for (let i = 0; i < count; i++) {
    const seedX = ((i * 389 + 17) % 1000) / 1000
    const seedY = ((i * 617 + 91) % 1000) / 1000
    const layer = (i % 3) + 1
    const fallSpeed = (0.045 + layer * 0.025) * speed
    const y = ((seedY + t * fallSpeed) % 1.08) * h - h * 0.04
    const sway = Math.sin(t * 1.3 + i) * (12 * layer) * (w / 1280)
    const x = ((seedX * w + sway + w) % w)
    const r = (1.6 + layer * 1.2) * (w / 1280)
    const alpha = 0.45 + layer * 0.16

    ctx.fillStyle = `rgba(245, 242, 234, ${alpha})`
    ctx.beginPath()
    ctx.arc(x, y, Math.max(1.2, r), 0, Math.PI * 2)
    ctx.fill()
  }
}

export function drawChristmasTree(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  height: number,
  t: number,
  withGifts = true,
) {
  const width = height * 0.68
  // Trunk
  ctx.fillStyle = '#5c3a21'
  ctx.fillRect(cx - width * 0.09, baseY - height * 0.12, width * 0.18, height * 0.13)

  // 4 Pine Tiers
  const tiers = 4
  for (let i = 0; i < tiers; i++) {
    const ratio = i / tiers
    const tierTopY = baseY - height * (0.94 - ratio * 0.56)
    const tierBotY = baseY - height * (0.68 - ratio * 0.56)
    const halfW = width * (0.18 + ratio * 0.34)

    ctx.fillStyle = i % 2 === 0 ? '#164B36' : '#1b5e43'
    ctx.beginPath()
    ctx.moveTo(cx, tierTopY)
    ctx.lineTo(cx + halfW, tierBotY)
    ctx.lineTo(cx - halfW, tierBotY)
    ctx.closePath()
    ctx.fill()
  }

  // Star Topper
  const starY = baseY - height * 0.96
  const starPulse = 1 + 0.12 * Math.sin(t * 3)
  const starGlow = ctx.createRadialGradient(cx, starY, 2, cx, starY, height * 0.11 * starPulse)
  starGlow.addColorStop(0, 'rgba(217, 182, 111, 0.85)')
  starGlow.addColorStop(1, 'rgba(217, 182, 111, 0)')
  ctx.fillStyle = starGlow
  ctx.beginPath()
  ctx.arc(cx, starY, height * 0.11 * starPulse, 0, Math.PI * 2)
  ctx.fill()

  drawStar(ctx, cx, starY, 5, height * 0.048, height * 0.022, '#FDE047')

  // Ornaments & Twinkling Lights
  const ornamentColors = ['#B83232', '#D9B66F', '#F5F2EA', '#38BDF8']
  for (let i = 0; i < 18; i++) {
    const row = Math.floor(i / 3)
    const progress = (row + 0.7) / 6.5
    const oy = baseY - height * (0.9 - progress * 0.72)
    const maxSpan = width * (0.1 + progress * 0.35)
    const ox = cx + Math.sin(i * 2.4) * maxSpan * 0.82
    const isLit = Math.sin(t * 3.5 + i * 1.9) > -0.2
    const r = height * 0.02

    ctx.fillStyle = ornamentColors[i % ornamentColors.length]
    ctx.globalAlpha = isLit ? 1 : 0.45
    ctx.beginPath()
    ctx.arc(ox, oy, r, 0, Math.PI * 2)
    ctx.fill()

    if (isLit) {
      ctx.fillStyle = 'rgba(255, 240, 180, 0.35)'
      ctx.beginPath()
      ctx.arc(ox, oy, r * 2.1, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  // Gifts under tree
  if (withGifts) {
    drawGiftBox(ctx, cx - width * 0.28, baseY - height * 0.11, width * 0.17, height * 0.11, '#B83232', '#D9B66F')
    drawGiftBox(ctx, cx + width * 0.12, baseY - height * 0.09, width * 0.15, height * 0.09, '#D9B66F', '#B83232')
    drawGiftBox(ctx, cx - width * 0.06, baseY - height * 0.08, width * 0.13, height * 0.08, '#164B36', '#F5F2EA')
  }
}

export function drawGiftBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  boxColor: string,
  ribbonColor: string,
) {
  ctx.fillStyle = boxColor
  drawRoundedRect(ctx, x, y, w, h, 4)
  ctx.fill()

  ctx.fillStyle = ribbonColor
  ctx.fillRect(x + w * 0.42, y, w * 0.16, h)
  ctx.fillRect(x, y + h * 0.38, w, h * 0.16)
}

export function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerRadius: number,
  innerRadius: number,
  color: string,
) {
  let rot = (Math.PI / 2) * 3
  const step = Math.PI / spikes
  ctx.beginPath()
  ctx.moveTo(cx, cy - outerRadius)
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius)
    rot += step
    ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius)
    rot += step
  }
  ctx.lineTo(cx, cy - outerRadius)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

export function drawFireplace(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  width: number,
  height: number,
  t: number,
) {
  const x = cx - width / 2
  const y = baseY - height

  // Warm ambient light spill
  const hearthGlow = ctx.createRadialGradient(
    cx,
    baseY - height * 0.28,
    width * 0.1,
    cx,
    baseY - height * 0.25,
    width * 1.15,
  )
  hearthGlow.addColorStop(0, 'rgba(249, 115, 22, 0.35)')
  hearthGlow.addColorStop(1, 'rgba(249, 115, 22, 0)')
  ctx.fillStyle = hearthGlow
  ctx.beginPath()
  ctx.arc(cx, baseY - height * 0.25, width * 1.15, 0, Math.PI * 2)
  ctx.fill()

  // Chimney & Mantel
  ctx.fillStyle = '#7c2d12'
  drawRoundedRect(ctx, x + width * 0.08, y, width * 0.84, height, 6)
  ctx.fill()

  ctx.fillStyle = '#9a3412'
  drawRoundedRect(ctx, x, y + height * 0.34, width, height * 0.09, 6)
  ctx.fill()

  // Firebox opening
  const boxW = width * 0.56
  const boxH = height * 0.5
  const boxX = cx - boxW / 2
  const boxY = baseY - boxH
  ctx.fillStyle = '#1c100b'
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, [boxW * 0.45, boxW * 0.45, 0, 0])
  ctx.fill()

  // Animated Flames
  for (let i = 0; i < 4; i++) {
    const offset = (i - 1.5) * (boxW * 0.14)
    const flicker = Math.sin(t * 7 + i * 2.1) * (boxH * 0.08)
    const flameH = boxH * (0.58 - Math.abs(i - 1.5) * 0.08) + flicker
    const flameW = boxW * 0.22
    const fx = cx + offset

    const fGrad = ctx.createLinearGradient(fx, baseY, fx, baseY - flameH)
    fGrad.addColorStop(0, '#ea580c')
    fGrad.addColorStop(0.55, '#f59e0b')
    fGrad.addColorStop(1, '#fef08a')

    ctx.fillStyle = fGrad
    ctx.beginPath()
    ctx.moveTo(fx - flameW, baseY - 4)
    ctx.quadraticCurveTo(fx - flameW * 0.6, baseY - flameH * 0.65, fx, baseY - flameH)
    ctx.quadraticCurveTo(fx + flameW * 0.6, baseY - flameH * 0.65, fx + flameW, baseY - 4)
    ctx.closePath()
    ctx.fill()
  }

  // Hanging Stockings
  const stockingColors = ['#B83232', '#164B36', '#D9B66F']
  for (let i = 0; i < 3; i++) {
    const sx = cx + (i - 1) * (width * 0.26)
    const sy = y + height * 0.43
    const sway = Math.sin(t * 1.8 + i) * 0.05
    ctx.save()
    ctx.translate(sx, sy)
    ctx.rotate(sway)
    ctx.fillStyle = stockingColors[i]
    drawRoundedRect(ctx, -width * 0.045, 0, width * 0.09, height * 0.16, 6)
    ctx.fill()
    drawRoundedRect(ctx, -width * 0.045, height * 0.12, width * 0.13, height * 0.06, 6)
    ctx.fill()
    ctx.fillStyle = '#F5F2EA'
    drawRoundedRect(ctx, -width * 0.052, -4, width * 0.104, height * 0.045, 4)
    ctx.fill()
    ctx.restore()
  }

  // Wreath above mantel
  const wy = y + height * 0.17
  const wr = width * 0.13
  ctx.strokeStyle = '#164B36'
  ctx.lineWidth = wr * 0.42
  ctx.beginPath()
  ctx.arc(cx, wy, wr, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = '#B83232'
  ctx.beginPath()
  ctx.arc(cx, wy - wr, wr * 0.24, 0, Math.PI * 2)
  ctx.fill()
}

export function drawSantaCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  t: number,
) {
  const bob = Math.sin(t * 3.2) * 4 * scale
  const wave = Math.sin(t * 5) * 0.35

  ctx.save()
  ctx.translate(cx, baseY + bob)
  ctx.scale(scale, scale)

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)'
  ctx.beginPath()
  ctx.ellipse(0, 0, 42, 10, 0, 0, Math.PI * 2)
  ctx.fill()

  // Boots
  ctx.fillStyle = '#1e293b'
  drawRoundedRect(ctx, -26, -24, 20, 22, 6)
  ctx.fill()
  drawRoundedRect(ctx, 6, -24, 20, 22, 6)
  ctx.fill()

  // Waving Arm
  ctx.save()
  ctx.translate(34, -85)
  ctx.rotate(-0.6 + wave)
  ctx.fillStyle = '#B83232'
  drawRoundedRect(ctx, 0, -10, 38, 18, 9)
  ctx.fill()
  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.arc(40, -1, 10, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Body
  ctx.fillStyle = '#B83232'
  ctx.beginPath()
  ctx.ellipse(0, -68, 42, 48, 0, 0, Math.PI * 2)
  ctx.fill()

  // Belt & Buckle
  ctx.fillStyle = '#111827'
  ctx.fillRect(-40, -68, 80, 14)
  ctx.strokeStyle = '#D9B66F'
  ctx.lineWidth = 4
  ctx.strokeRect(-11, -70, 22, 18)

  // Head
  ctx.fillStyle = '#fed7aa'
  ctx.beginPath()
  ctx.arc(0, -124, 24, 0, Math.PI * 2)
  ctx.fill()

  // Beard
  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.ellipse(0, -108, 26, 22, 0, 0, Math.PI)
  ctx.fill()

  // Eyes & Rosy Cheeks
  ctx.fillStyle = '#111827'
  ctx.beginPath()
  ctx.arc(-8, -128, 3, 0, Math.PI * 2)
  ctx.arc(8, -128, 3, 0, Math.PI * 2)
  ctx.fill()

  // Hat
  ctx.fillStyle = '#B83232'
  ctx.beginPath()
  ctx.moveTo(-25, -134)
  ctx.quadraticCurveTo(0, -182, 26, -150)
  ctx.lineTo(25, -134)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#F5F2EA'
  drawRoundedRect(ctx, -27, -140, 54, 12, 6)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(28, -148, 8, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

export function drawSnowmanCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  t: number,
) {
  const sway = Math.sin(t * 2.1) * 0.04
  const wave = Math.sin(t * 4.2) * 0.3

  ctx.save()
  ctx.translate(cx, baseY)
  ctx.scale(scale, scale)
  ctx.rotate(sway)

  // Bottom & Middle & Head
  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.arc(0, -36, 38, 0, Math.PI * 2)
  ctx.arc(0, -86, 28, 0, Math.PI * 2)
  ctx.arc(0, -126, 20, 0, Math.PI * 2)
  ctx.fill()

  // Scarf
  ctx.fillStyle = '#B83232'
  drawRoundedRect(ctx, -24, -108, 48, 11, 5)
  ctx.fill()
  drawRoundedRect(ctx, 8, -104, 12, 28, 5)
  ctx.fill()

  // Stick Arms
  ctx.strokeStyle = '#78350f'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(-26, -88)
  ctx.lineTo(-56, -105 + wave * 20)
  ctx.moveTo(26, -88)
  ctx.lineTo(56, -108 - wave * 20)
  ctx.stroke()

  // Carrot Nose & Eyes
  ctx.fillStyle = '#f97316'
  ctx.beginPath()
  ctx.moveTo(0, -126)
  ctx.lineTo(18, -123)
  ctx.lineTo(0, -120)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#111827'
  ctx.beginPath()
  ctx.arc(-7, -132, 2.5, 0, Math.PI * 2)
  ctx.arc(7, -132, 2.5, 0, Math.PI * 2)
  ctx.fill()

  // Top Hat
  ctx.fillStyle = '#1e293b'
  ctx.fillRect(-24, -145, 48, 6)
  ctx.fillRect(-16, -172, 32, 28)
  ctx.fillStyle = '#B83232'
  ctx.fillRect(-16, -150, 32, 5)

  ctx.restore()
}

export function drawFlyingSleigh(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  // Magic Stardust Trail
  for (let i = 0; i < 12; i++) {
    const px = -70 - i * 16
    const py = Math.sin(t * 5 + i) * 8
    const alpha = Math.max(0, 0.8 - i * 0.065)
    ctx.fillStyle = `rgba(217, 182, 111, ${alpha})`
    ctx.beginPath()
    ctx.arc(px, py, 3.5 - i * 0.2, 0, Math.PI * 2)
    ctx.fill()
  }

  // Sleigh
  ctx.strokeStyle = '#D9B66F'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(-45, 22)
  ctx.quadraticCurveTo(0, 26, 48, 12)
  ctx.stroke()

  ctx.fillStyle = '#B83232'
  drawRoundedRect(ctx, -40, -12, 74, 28, 10)
  ctx.fill()

  // Santa in Sleigh
  ctx.fillStyle = '#fed7aa'
  ctx.beginPath()
  ctx.arc(-5, -24, 11, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#B83232'
  ctx.beginPath()
  ctx.moveTo(-16, -28)
  ctx.lineTo(-5, -45)
  ctx.lineTo(6, -28)
  ctx.closePath()
  ctx.fill()

  // Reindeer
  for (let r = 0; r < 2; r++) {
    const rx = 75 + r * 58
    const leap = Math.sin(t * 7 + r * 1.4) * 7
    ctx.save()
    ctx.translate(rx, leap)
    ctx.fillStyle = '#92400e'
    ctx.beginPath()
    ctx.ellipse(0, 0, 18, 10, -0.15, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(16, -12, 8, 0, Math.PI * 2)
    ctx.fill()
    // Red nose on lead reindeer
    if (r === 1) {
      ctx.fillStyle = '#ef4444'
      ctx.beginPath()
      ctx.arc(24, -12, 3.5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }

  ctx.restore()
}

export function drawStringLights(
  ctx: CanvasRenderingContext2D,
  w: number,
  y: number,
  t: number,
  count = 16,
) {
  ctx.strokeStyle = 'rgba(245, 242, 234, 0.35)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(0, y)
  ctx.quadraticCurveTo(w * 0.5, y + 36, w, y)
  ctx.stroke()

  const colors = ['#D9B66F', '#B83232', '#22c55e', '#38BDF8']
  for (let i = 1; i < count; i++) {
    const ratio = i / count
    const lx = w * ratio
    const ly = y + Math.sin(ratio * Math.PI) * 18
    const glowOn = Math.sin(t * 3 + i * 0.9) > -0.3

    ctx.fillStyle = colors[i % colors.length]
    ctx.globalAlpha = glowOn ? 1 : 0.35
    ctx.beginPath()
    ctx.arc(lx, ly + 6, 5.5 * (w / 1280), 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
  }
}
