import type { ResolvedSceneEffects } from './livingEffectsResolver'
import type { QualityProfile } from '@/hooks/useDeviceCapabilities'

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha: number,
  color = '254, 243, 199',
) {
  if (alpha <= 0.02) return
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`
  ctx.beginPath()
  ctx.moveTo(0, -size)
  ctx.quadraticCurveTo(size * 0.14, -size * 0.14, size, 0)
  ctx.quadraticCurveTo(size * 0.14, size * 0.14, 0, size)
  ctx.quadraticCurveTo(-size * 0.14, size * 0.14, -size, 0)
  ctx.quadraticCurveTo(-size * 0.14, -size * 0.14, 0, -size)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function renderLivingChristmasEffects(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  resolved: ResolvedSceneEffects,
  quality: QualityProfile,
) {
  ctx.clearRect(0, 0, w, h)
  const { activeEffects } = resolved
  if (activeEffects.size === 0) return

  const scale = Math.max(0.6, Math.min(1.6, w / 1440))

  // 1. Drifting Night Clouds (upper atmosphere)
  if (activeEffects.has('driftingClouds')) {
    for (let i = 0; i < 3; i++) {
      const speed = 0.008 + i * 0.004
      const progress = ((t * speed + i * 0.37) % 1.4) - 0.2
      const cx = progress * w
      const cy = h * (0.1 + i * 0.065)
      const rx = w * (0.18 + i * 0.04)
      const ry = h * (0.042 + i * 0.012)
      const grad = ctx.createRadialGradient(cx, cy, rx * 0.1, cx, cy, rx)
      grad.addColorStop(0, 'rgba(226, 232, 240, 0.055)')
      grad.addColorStop(1, 'rgba(226, 232, 240, 0)')
      ctx.fillStyle = grad
      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(1, ry / rx)
      ctx.beginPath()
      ctx.arc(0, 0, rx, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  // 2. Soft Atmospheric Mist (horizon / lower depth)
  if (activeEffects.has('softMist')) {
    const mistDrift = Math.sin(t * 0.22) * w * 0.04
    const mistGrad = ctx.createLinearGradient(0, h * 0.62, 0, h)
    mistGrad.addColorStop(0, 'rgba(245, 242, 234, 0)')
    mistGrad.addColorStop(0.55, 'rgba(226, 232, 240, 0.045)')
    mistGrad.addColorStop(1, 'rgba(15, 23, 42, 0.08)')
    ctx.fillStyle = mistGrad
    ctx.fillRect(0, h * 0.62, w, h * 0.38)

    if (quality.enableSoftGlows) {
      const cx = w * 0.5 + mistDrift
      const cy = h * 0.84
      const plume = ctx.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.45)
      plume.addColorStop(0, 'rgba(245, 242, 234, 0.04)')
      plume.addColorStop(1, 'rgba(245, 242, 234, 0)')
      ctx.fillStyle = plume
      ctx.fillRect(0, h * 0.55, w, h * 0.45)
    }
  }

  // 3. Distant Village Lights (horizon warm glimmers)
  if (activeEffects.has('distantLights')) {
    for (let i = 0; i < 12; i++) {
      const lx = (((i * 271 + 83) % 920) / 1000 + 0.04) * w
      const ly = (0.58 + ((i * 137) % 140) / 1000) * h
      const pulse = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(t * (0.7 + (i % 4) * 0.23) + i * 2.1))
      const radius = (2.2 + (i % 3) * 0.9) * scale
      ctx.fillStyle = `rgba(245, 180, 75, ${(pulse * 0.55).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(lx, ly, radius, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // 4. Chimney Smoke Wisps (gentle rising curls)
  if (activeEffects.has('chimneySmoke')) {
    const anchors = [0.24, 0.72]
    for (let a = 0; a < anchors.length; a++) {
      const baseX = w * anchors[a]
      const baseY = h * (0.48 + a * 0.04)
      for (let p = 0; p < 7; p++) {
        const life = (t * 0.11 + p / 7 + a * 0.4) % 1
        const sx = baseX + Math.sin(life * 5.2 + a) * 18 * scale + life * 24 * scale
        const sy = baseY - life * h * 0.18
        const r = (6 + life * 20) * scale
        const alpha = Math.sin(life * Math.PI) * 0.075
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sx, sy, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  // 5. Golden Reflections & Character Ambient Breathing Light
  if (activeEffects.has('goldenReflections') || activeEffects.has('characterMotion')) {
    const breath = 0.5 + 0.5 * Math.sin(t * 0.95)
    if (quality.enableSoftGlows && activeEffects.has('goldenReflections')) {
      const leftGlow = ctx.createRadialGradient(
        w * 0.14,
        h * 0.82,
        10,
        w * 0.14,
        h * 0.82,
        w * 0.34,
      )
      leftGlow.addColorStop(0, `rgba(229, 154, 70, ${(0.055 + breath * 0.035).toFixed(3)})`)
      leftGlow.addColorStop(1, 'rgba(229, 154, 70, 0)')
      ctx.fillStyle = leftGlow
      ctx.fillRect(0, h * 0.35, w * 0.55, h * 0.65)
    }

    if (activeEffects.has('characterMotion') && quality.enableSoftGlows) {
      const centerRim = ctx.createRadialGradient(
        w * 0.5,
        h * 0.68,
        w * 0.04,
        w * 0.5,
        h * 0.68,
        w * 0.38,
      )
      centerRim.addColorStop(0, `rgba(253, 230, 138, ${(0.025 + breath * 0.02).toFixed(3)})`)
      centerRim.addColorStop(1, 'rgba(253, 230, 138, 0)')
      ctx.fillStyle = centerRim
      ctx.fillRect(w * 0.1, h * 0.25, w * 0.8, h * 0.7)
    }
  }

  // 6. Twinkling Warm Christmas Bokeh Lights (upper garland aura)
  if (activeEffects.has('twinklingLights')) {
    const bulbCount = quality.tier === 'economico' ? 7 : 12
    for (let i = 0; i < bulbCount; i++) {
      const ratio = (i + 0.5) / bulbCount
      const bx = ratio * w
      const sag = Math.sin(ratio * Math.PI) * h * 0.028
      const by = h * 0.032 + sag
      const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.35 + i * 1.3))
      const isRuby = i % 5 === 2
      const rgb = isRuby ? '220, 75, 75' : '245, 198, 105'

      if (quality.enableSoftGlows) {
        const halo = ctx.createRadialGradient(bx, by, 1, bx, by, 18 * scale)
        halo.addColorStop(0, `rgba(${rgb}, ${(wave * 0.26).toFixed(3)})`)
        halo.addColorStop(1, `rgba(${rgb}, 0)`)
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(bx, by, 18 * scale, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = `rgba(255, 248, 225, ${(wave * 0.48).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(bx, by, 2.3 * scale, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // 7. Rare Shooting Stars (every 13 seconds, visible for ~1.25s)
  if (activeEffects.has('shootingStars')) {
    const cycleDuration = 13.5
    const cycleIndex = Math.floor(t / cycleDuration)
    const localT = t % cycleDuration
    if (localT > 2.0 && localT < 3.25) {
      const p = (localT - 2.0) / 1.25
      const ease = 1 - Math.pow(1 - p, 2)
      const startX = (0.18 + ((cycleIndex * 29) % 55) / 100) * w
      const startY = (0.07 + ((cycleIndex * 17) % 16) / 100) * h
      const dx = (cycleIndex % 2 === 0 ? 1 : -1) * w * 0.22
      const dy = h * 0.13
      const headX = startX + dx * ease
      const headY = startY + dy * ease
      const tailX = startX + dx * Math.max(0, ease - 0.24)
      const tailY = startY + dy * Math.max(0, ease - 0.24)
      const fade = Math.sin(p * Math.PI) * resolved.magicAlphaMultiplier

      const trail = ctx.createLinearGradient(tailX, tailY, headX, headY)
      trail.addColorStop(0, 'rgba(254, 243, 199, 0)')
      trail.addColorStop(1, `rgba(254, 243, 199, ${(fade * 0.85).toFixed(3)})`)
      ctx.strokeStyle = trail
      ctx.lineWidth = 2.2 * scale
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(tailX, tailY)
      ctx.lineTo(headX, headY)
      ctx.stroke()

      drawFourPointSparkle(ctx, headX, headY, 6.5 * scale, fade * 0.9)
    }
  }

  // 8. Occasional Magical Trails (graceful curved golden wisp)
  if (activeEffects.has('magicTrails')) {
    const cycle = 16
    const local = t % cycle
    if (local > 5 && local < 9.5) {
      const p = (local - 5) / 4.5
      const fade = Math.sin(p * Math.PI) * 0.35 * resolved.magicAlphaMultiplier
      ctx.save()
      ctx.strokeStyle = `rgba(245, 208, 115, ${fade.toFixed(3)})`
      ctx.lineWidth = 1.8 * scale
      ctx.beginPath()
      for (let s = 0; s <= 16; s++) {
        const u = p - s * 0.014
        if (u < 0 || u > 1) continue
        const mx = (0.15 + u * 0.7) * w
        const my = h * (0.46 + Math.sin(u * Math.PI * 2.2) * 0.08)
        if (s === 0) ctx.moveTo(mx, my)
        else ctx.lineTo(mx, my)
      }
      ctx.stroke()
      ctx.restore()
    }
  }

  // 9. Luminous Stardust Particles (floating golden motes)
  if (resolved.luminousParticleCount > 0) {
    for (let i = 0; i < resolved.luminousParticleCount; i++) {
      const seedX = ((i * 463 + 31) % 1000) / 1000
      const seedY = ((i * 719 + 77) % 1000) / 1000
      const riseSpeed = 0.014 + (i % 4) * 0.005
      const yRatio = (1 - ((seedY + t * riseSpeed) % 1) + 1) % 1
      const y = (0.12 + yRatio * 0.82) * h
      const xDrift = Math.sin(t * (0.55 + (i % 3) * 0.18) + i * 1.9) * 24 * scale
      const x = ((seedX * w + xDrift + w) % w)
      const pulse =
        (0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.6 + i * 2.3), 2)) *
        resolved.magicAlphaMultiplier
      const r = (1.3 + (i % 3) * 0.85) * scale

      ctx.fillStyle = `rgba(251, 211, 116, ${(pulse * 0.55).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // 10. Delicate 4-Point Sparkles
  if (resolved.sparkleCount > 0) {
    for (let i = 0; i < resolved.sparkleCount; i++) {
      const sx = (((i * 577 + 113) % 920) / 1000 + 0.04) * w
      const sy = (((i * 349 + 61) % 780) / 1000 + 0.08) * h
      const wave = Math.max(0, Math.sin(t * (0.9 + (i % 5) * 0.22) + i * 3.1))
      const alpha = Math.pow(wave, 3) * 0.68 * resolved.magicAlphaMultiplier
      const size = (3.8 + (i % 3) * 2.1) * scale
      drawFourPointSparkle(ctx, sx, sy, size, alpha)
    }
  }

  // 11. Natural Multi-Depth Snowfall (far crisp, mid organic drift, rare foreground bokeh)
  if (resolved.snowFlakeCount > 0) {
    const speedMult = resolved.snowSpeedMultiplier
    for (let i = 0; i < resolved.snowFlakeCount; i++) {
      // Depth planes: 0 = far (55%), 1 = mid (35%), 2 = near bokeh (10%)
      const mod = i % 20
      const plane = mod === 0 || mod === 11 ? 2 : mod % 2 === 0 ? 0 : 1

      const seedX = ((i * 397 + 43) % 1000) / 1000
      const seedY = ((i * 653 + 19) % 1000) / 1000
      const baseFall = plane === 0 ? 0.026 : plane === 1 ? 0.046 : 0.068
      const individualVar = 0.86 + ((i * 23) % 29) / 100
      const y = ((seedY + t * baseFall * individualVar * speedMult) % 1.1) * h - h * 0.05

      // Dual-harmonic lateral breeze so flakes never move in artificial synchronized waves
      const swayA = Math.sin(t * (0.55 + plane * 0.18) + i * 1.73) * (10 + plane * 11) * scale
      const swayB = Math.cos(t * 0.27 + i * 0.61) * (6 + plane * 5) * scale
      const x = (seedX * w + swayA + swayB + w) % w

      if (plane === 2 && quality.enableSoftGlows) {
        const bokehR = (5.2 + (i % 3) * 1.8) * scale
        const grad = ctx.createRadialGradient(x, y, 0.5, x, y, bokehR)
        grad.addColorStop(0, 'rgba(245, 242, 234, 0.28)')
        grad.addColorStop(1, 'rgba(245, 242, 234, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, bokehR, 0, Math.PI * 2)
        ctx.fill()
      } else {
        const r = (plane === 0 ? 1.25 : 2.35) * (0.85 + (i % 3) * 0.16) * scale
        const alpha = plane === 0 ? 0.34 : 0.58
        ctx.fillStyle = `rgba(245, 242, 234, ${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, Math.max(0.9, r), 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  // 12. Subtle Evergreen Bough Silhouette Sway in Top Corners (window-to-another-world framing)
  if (activeEffects.has('treeSway')) {
    const sway = Math.sin(t * 0.85) * 4.5 * scale
    ctx.save()
    ctx.fillStyle = 'rgba(12, 34, 25, 0.42)'
    // Top-left gentle pine needles silhouette
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(w * 0.065 + sway, h * 0.015, w * 0.11 + sway, h * 0.055)
    ctx.quadraticCurveTo(w * 0.05 + sway * 0.5, h * 0.045, 0, h * 0.095)
    ctx.closePath()
    ctx.fill()

    // Top-right gentle pine needles silhouette
    ctx.beginPath()
    ctx.moveTo(w, 0)
    ctx.quadraticCurveTo(w * 0.935 - sway, h * 0.015, w * 0.89 - sway, h * 0.055)
    ctx.quadraticCurveTo(w * 0.95 - sway * 0.5, h * 0.045, w, h * 0.095)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }
}
