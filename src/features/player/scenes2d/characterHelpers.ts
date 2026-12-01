import {
  drawChristmasTree,
  drawGiftBox,
  drawRoundedRect,
  drawSnowfall,
  drawStar,
} from './drawHelpers'

export function drawElfCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  t: number,
  shirtColor = '#164B36',
) {
  const bounce = Math.abs(Math.sin(t * 4)) * 6 * scale
  const armWave = Math.sin(t * 6) * 0.4

  ctx.save()
  ctx.translate(cx, baseY - bounce)
  ctx.scale(scale, scale)

  // Curled Elf Shoes
  ctx.fillStyle = '#B83232'
  drawRoundedRect(ctx, -22, -16, 18, 14, 6)
  ctx.fill()
  drawRoundedRect(ctx, 4, -16, 18, 14, 6)
  ctx.fill()

  // Legs
  ctx.fillStyle = '#F5F2EA'
  ctx.fillRect(-16, -42, 10, 28)
  ctx.fillRect(6, -42, 10, 28)

  // Waving Arm
  ctx.save()
  ctx.translate(22, -72)
  ctx.rotate(-0.5 + armWave)
  ctx.fillStyle = shirtColor
  drawRoundedRect(ctx, 0, -6, 26, 12, 6)
  ctx.fill()
  ctx.fillStyle = '#fed7aa'
  ctx.beginPath()
  ctx.arc(28, 0, 7, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Tunic
  ctx.fillStyle = shirtColor
  ctx.beginPath()
  ctx.moveTo(-24, -40)
  ctx.lineTo(24, -40)
  ctx.lineTo(18, -84)
  ctx.lineTo(-18, -84)
  ctx.closePath()
  ctx.fill()

  // Gold Belt
  ctx.fillStyle = '#D9B66F'
  ctx.fillRect(-20, -56, 40, 7)

  // Head & Pointy Ears
  ctx.fillStyle = '#fed7aa'
  ctx.beginPath()
  ctx.arc(0, -100, 18, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(-18, -102)
  ctx.lineTo(-28, -108)
  ctx.lineTo(-16, -94)
  ctx.moveTo(18, -102)
  ctx.lineTo(28, -108)
  ctx.lineTo(16, -94)
  ctx.fill()

  // Eyes & Smile
  ctx.fillStyle = '#111827'
  ctx.beginPath()
  ctx.arc(-6, -102, 2.5, 0, Math.PI * 2)
  ctx.arc(6, -102, 2.5, 0, Math.PI * 2)
  ctx.fill()

  // Pointy Elf Hat
  ctx.fillStyle = shirtColor
  ctx.beginPath()
  ctx.moveTo(-20, -110)
  ctx.lineTo(4, -148)
  ctx.lineTo(20, -110)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#D9B66F'
  ctx.beginPath()
  ctx.arc(4, -150, 6, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

export function drawPenguinCharacter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  t: number,
  scarfColor = '#B83232',
) {
  const waddle = Math.sin(t * 4.5) * 0.08
  ctx.save()
  ctx.translate(cx, baseY)
  ctx.scale(scale, scale)
  ctx.rotate(waddle)

  // Feet
  ctx.fillStyle = '#f97316'
  ctx.beginPath()
  ctx.ellipse(-12, -4, 11, 5, 0, 0, Math.PI * 2)
  ctx.ellipse(12, -4, 11, 5, 0, 0, Math.PI * 2)
  ctx.fill()

  // Body
  ctx.fillStyle = '#0f172a'
  ctx.beginPath()
  ctx.ellipse(0, -45, 28, 40, 0, 0, Math.PI * 2)
  ctx.fill()

  // White Belly
  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.ellipse(0, -40, 19, 28, 0, 0, Math.PI * 2)
  ctx.fill()

  // Scarf
  ctx.fillStyle = scarfColor
  drawRoundedRect(ctx, -20, -72, 40, 9, 4)
  ctx.fill()
  drawRoundedRect(ctx, 8, -70, 9, 22, 4)
  ctx.fill()

  // Beak & Eyes
  ctx.fillStyle = '#f97316'
  ctx.beginPath()
  ctx.moveTo(-5, -84)
  ctx.lineTo(5, -84)
  ctx.lineTo(0, -77)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(-8, -90, 4, 0, Math.PI * 2)
  ctx.arc(8, -90, 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#0f172a'
  ctx.beginPath()
  ctx.arc(-8, -90, 2, 0, Math.PI * 2)
  ctx.arc(8, -90, 2, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

export function drawNutcracker(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  t: number,
) {
  const march = Math.sin(t * 3) * 3
  ctx.save()
  ctx.translate(cx, baseY + march)
  ctx.scale(scale, scale)

  // Boots
  ctx.fillStyle = '#111827'
  ctx.fillRect(-20, -28, 16, 28)
  ctx.fillRect(4, -28, 16, 28)

  // Coat
  ctx.fillStyle = '#B83232'
  drawRoundedRect(ctx, -26, -92, 52, 64, 6)
  ctx.fill()

  // Gold Epaulettes & Trim
  ctx.fillStyle = '#D9B66F'
  ctx.fillRect(-30, -92, 60, 8)
  ctx.fillRect(-26, -50, 52, 8)
  for (let i = 0; i < 3; i++) {
    ctx.beginPath()
    ctx.arc(0, -80 + i * 11, 3.5, 0, Math.PI * 2)
    ctx.fill()
  }

  // Head & Beard
  ctx.fillStyle = '#fed7aa'
  ctx.fillRect(-18, -124, 36, 32)
  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.moveTo(-14, -98)
  ctx.lineTo(14, -98)
  ctx.lineTo(0, -76)
  ctx.closePath()
  ctx.fill()

  // Tall Crown Hat
  ctx.fillStyle = '#111827'
  drawRoundedRect(ctx, -22, -164, 44, 42, 4)
  ctx.fill()
  ctx.fillStyle = '#D9B66F'
  ctx.fillRect(-22, -130, 44, 6)

  ctx.restore()
}

export function drawChristmasTrain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  t: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  // Puffing steam clouds
  for (let s = 0; s < 4; s++) {
    const age = (t * 1.8 + s * 0.45) % 1.8
    const sx = 62 - age * 35
    const sy = -70 - age * 45
    const sr = 8 + age * 14
    ctx.fillStyle = `rgba(245, 242, 234, ${Math.max(0, 0.7 - age * 0.38)})`
    ctx.beginPath()
    ctx.arc(sx, sy, sr, 0, Math.PI * 2)
    ctx.fill()
  }

  // Gift Wagon
  ctx.fillStyle = '#164B36'
  drawRoundedRect(ctx, -110, -44, 85, 36, 6)
  ctx.fill()
  drawGiftBox(ctx, -98, -70, 26, 26, '#D9B66F', '#B83232')
  drawGiftBox(ctx, -64, -66, 24, 22, '#B83232', '#F5F2EA')

  // Locomotive
  ctx.fillStyle = '#B83232'
  drawRoundedRect(ctx, -10, -56, 92, 48, 8)
  ctx.fill()
  ctx.fillStyle = '#D9B66F'
  ctx.fillRect(54, -76, 16, 22)
  ctx.fillStyle = '#fef08a'
  ctx.fillRect(-2, -46, 24, 20)

  // Wheels
  const wheelPositions = [-92, -42, 12, 58]
  wheelPositions.forEach((wx) => {
    ctx.fillStyle = '#1e293b'
    ctx.beginPath()
    ctx.arc(wx, -4, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#D9B66F'
    ctx.beginPath()
    ctx.arc(wx, -4, 5, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.restore()
}

export function drawCarousel(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  size: number,
  t: number,
) {
  ctx.save()
  ctx.translate(cx, baseY)

  // Base platform
  ctx.fillStyle = '#D9B66F'
  drawRoundedRect(ctx, -size * 0.55, -size * 0.08, size * 1.1, size * 0.08, 8)
  ctx.fill()

  // Poles & bobbing horses/ornaments
  for (let i = 0; i < 4; i++) {
    const phase = (i / 4) * Math.PI * 2 + t * 1.8
    const px = Math.sin(phase) * size * 0.38
    const bob = Math.sin(t * 4 + i * 1.5) * size * 0.05
    ctx.strokeStyle = '#D9B66F'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(px, -size * 0.08)
    ctx.lineTo(px, -size * 0.65)
    ctx.stroke()

    ctx.fillStyle = i % 2 === 0 ? '#B83232' : '#F5F2EA'
    ctx.beginPath()
    ctx.ellipse(px, -size * 0.32 + bob, size * 0.09, size * 0.055, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  // Tent Roof
  ctx.fillStyle = '#B83232'
  ctx.beginPath()
  ctx.moveTo(-size * 0.58, -size * 0.62)
  ctx.lineTo(0, -size * 0.94)
  ctx.lineTo(size * 0.58, -size * 0.62)
  ctx.closePath()
  ctx.fill()

  // Twinkling roof bulbs
  for (let b = 0; b < 9; b++) {
    const bx = -size * 0.48 + b * (size * 0.12)
    const on = Math.sin(t * 5 + b) > 0
    ctx.fillStyle = on ? '#FEF08A' : '#D9B66F'
    ctx.beginPath()
    ctx.arc(bx, -size * 0.62, 5, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

export function drawSnowGlobe(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  t: number,
) {
  // Pedestal
  ctx.fillStyle = '#78350f'
  drawRoundedRect(ctx, cx - radius * 0.65, cy + radius * 0.72, radius * 1.3, radius * 0.32, 10)
  ctx.fill()
  ctx.fillStyle = '#D9B66F'
  ctx.fillRect(cx - radius * 0.45, cy + radius * 0.82, radius * 0.9, radius * 0.1)

  // Glass Sphere
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.clip()

  const sky = ctx.createLinearGradient(0, cy - radius, 0, cy + radius)
  sky.addColorStop(0, '#0f172a')
  sky.addColorStop(1, '#1e3a5f')
  ctx.fillStyle = sky
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)

  ctx.fillStyle = '#F5F2EA'
  ctx.fillRect(cx - radius, cy + radius * 0.45, radius * 2, radius * 0.6)

  drawChristmasTree(ctx, cx, cy + radius * 0.55, radius * 0.95, t, true)
  drawSnowfall(ctx, cx + radius, cy + radius, t, 45, 1.2)
  ctx.restore()

  // Glass Rim & Highlight
  ctx.strokeStyle = 'rgba(245, 242, 234, 0.55)'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.stroke()
}

export function drawAngel(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  t: number,
) {
  const floatY = Math.sin(t * 2.2) * 10 * scale
  const wingFlap = Math.sin(t * 3.5) * 0.12

  ctx.save()
  ctx.translate(cx, cy + floatY)
  ctx.scale(scale, scale)

  // Halo
  ctx.strokeStyle = '#FEF08A'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.ellipse(0, -108, 18, 6, 0, 0, Math.PI * 2)
  ctx.stroke()

  // Wings
  ctx.fillStyle = 'rgba(245, 242, 234, 0.88)'
  ctx.save()
  ctx.rotate(-0.2 + wingFlap)
  ctx.beginPath()
  ctx.ellipse(-34, -45, 34, 16, -0.4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  ctx.save()
  ctx.rotate(0.2 - wingFlap)
  ctx.beginPath()
  ctx.ellipse(34, -45, 34, 16, 0.4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Robe
  ctx.fillStyle = '#F5F2EA'
  ctx.beginPath()
  ctx.moveTo(0, -72)
  ctx.lineTo(32, 20)
  ctx.lineTo(-32, 20)
  ctx.closePath()
  ctx.fill()

  // Head & Trumpet
  ctx.fillStyle = '#fed7aa'
  ctx.beginPath()
  ctx.arc(0, -84, 15, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#D9B66F'
  ctx.beginPath()
  ctx.moveTo(12, -80)
  ctx.lineTo(48, -92)
  ctx.lineTo(48, -74)
  ctx.closePath()
  ctx.fill()

  ctx.restore()
}

export function drawDeer(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  t: number,
) {
  const nod = Math.sin(t * 2) * 0.08
  ctx.save()
  ctx.translate(cx, baseY)
  ctx.scale(scale, scale)

  ctx.fillStyle = '#78350f'
  ctx.fillRect(-20, -34, 7, 34)
  ctx.fillRect(14, -34, 7, 34)
  ctx.beginPath()
  ctx.ellipse(0, -42, 28, 16, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.translate(22, -52)
  ctx.rotate(nod)
  ctx.fillRect(-5, -24, 10, 26)
  ctx.beginPath()
  ctx.ellipse(8, -26, 14, 9, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#92400e'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(2, -34)
  ctx.lineTo(-4, -52)
  ctx.moveTo(-2, -44)
  ctx.lineTo(6, -50)
  ctx.stroke()
  ctx.restore()

  ctx.restore()
}

export function drawMagicalSparkles(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  count = 16,
) {
  for (let i = 0; i < count; i++) {
    const sx = ((i * 271 + 83) % 1000) / 1000 * w
    const sy = ((i * 419 + 47) % 1000) / 1000 * h * 0.85
    const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.5 + i))
    drawStar(ctx, sx, sy, 4, 8 * pulse * (w / 1280), 2.5 * pulse * (w / 1280), '#FEF08A')
  }
}
