import { drawMagicalSparkles } from './characterHelpers'
import {
  drawChristmasTree,
  drawFlyingSleigh,
  drawMoon,
  drawRoundedRect,
  drawSantaCharacter,
  drawSkyGradient,
  drawSnowfall,
  drawStar,
  drawStringLights,
  drawTwinklingStars,
} from './drawHelpers'

interface PhraseSceneConfig {
  phrase: string
  subtitle: string
  skyTop: string
  skyBottom: string
  accent: string
  backdrop: 'tree' | 'star' | 'candles' | 'lights' | 'sleigh' | 'hearth' | 'aurora' | 'santa' | 'newyear'
}

const PHRASE_SCENES: Record<string, PhraseSceneConfig> = {
  'phrase-feliz-natal': {
    phrase: 'Feliz Natal',
    subtitle: 'Que a magia ilumine seu lar',
    skyTop: '#0b1324',
    skyBottom: '#164B36',
    accent: '#D9B66F',
    backdrop: 'tree',
  },
  'phrase-paz-e-luz': {
    phrase: 'Paz & Luz',
    subtitle: 'Serenidade nesta noite santa',
    skyTop: '#070d19',
    skyBottom: '#172554',
    accent: '#FEF08A',
    backdrop: 'star',
  },
  'phrase-noite-de-amor': {
    phrase: 'Noite de Amor',
    subtitle: 'Calor, carinho e partilha',
    skyTop: '#3b0d11',
    skyBottom: '#1a0608',
    accent: '#D9B66F',
    backdrop: 'candles',
  },
  'phrase-boas-festas': {
    phrase: 'Boas Festas',
    subtitle: 'Momentos inesquecíveis juntos',
    skyTop: '#101827',
    skyBottom: '#1e293b',
    accent: '#D9B66F',
    backdrop: 'lights',
  },
  'phrase-magia-no-ar': {
    phrase: 'Magia no Ar',
    subtitle: 'Acredite no encanto do Natal',
    skyTop: '#081020',
    skyBottom: '#1e3a5f',
    accent: '#F5F2EA',
    backdrop: 'sleigh',
  },
  'phrase-gratidao-uniao': {
    phrase: 'Gratidão & União',
    subtitle: 'O melhor presente é estar junto',
    skyTop: '#2b140d',
    skyBottom: '#140906',
    accent: '#D9B66F',
    backdrop: 'hearth',
  },
  'phrase-esperanca': {
    phrase: 'Brilhe a Esperança',
    subtitle: 'Luzes para um novo tempo',
    skyTop: '#07161b',
    skyBottom: '#164B36',
    accent: '#A7F3D0',
    backdrop: 'aurora',
  },
  'phrase-alegria': {
    phrase: 'Alegria de Celebrar',
    subtitle: 'Sorrisos, abraços e festa',
    skyTop: '#7f1d1d',
    skyBottom: '#2d0a0a',
    accent: '#FEF08A',
    backdrop: 'santa',
  },
  'phrase-ano-novo': {
    phrase: 'Próspero Ano Novo',
    subtitle: 'Saúde, paz e realizações',
    skyTop: '#050814',
    skyBottom: '#101827',
    accent: '#D9B66F',
    backdrop: 'newyear',
  },
}

export function isPhraseSceneId(sceneId: string): boolean {
  return sceneId in PHRASE_SCENES
}

export function renderPhraseScene2D(
  sceneId: string,
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const cfg = PHRASE_SCENES[sceneId]
  if (!cfg) return

  const s = Math.min(w, h) / 720
  drawSkyGradient(ctx, w, h, cfg.skyTop, cfg.skyBottom)
  drawTwinklingStars(ctx, w, h, t, 55, 0.85)

  // Backdrop Layer
  switch (cfg.backdrop) {
    case 'tree':
      drawChristmasTree(ctx, w * 0.16, h * 0.9, h * 0.56, t, true)
      drawChristmasTree(ctx, w * 0.84, h * 0.9, h * 0.56, t, true)
      break
    case 'star': {
      const pulse = 1 + 0.1 * Math.sin(t * 2)
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.22, 4, w * 0.5, h * 0.22, 180 * s * pulse)
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.75)')
      glow.addColorStop(1, 'rgba(254, 240, 138, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.22, 180 * s * pulse, 0, Math.PI * 2)
      ctx.fill()
      drawStar(ctx, w * 0.5, h * 0.22, 4, 42 * s * pulse, 12 * s * pulse, '#FEF08A')
      break
    }
    case 'candles':
      ;[0.18, 0.82].forEach((px, i) => {
        const cx = w * px
        const cy = h * 0.78
        ctx.fillStyle = '#F5F2EA'
        drawRoundedRect(ctx, cx - 16 * s, cy - 90 * s, 32 * s, 90 * s, 6)
        ctx.fill()
        const fl = 1 + 0.15 * Math.sin(t * 7 + i)
        ctx.fillStyle = '#fde047'
        ctx.beginPath()
        ctx.ellipse(cx, cy - 106 * s, 9 * s, 18 * s * fl, 0, 0, Math.PI * 2)
        ctx.fill()
      })
      break
    case 'lights':
      drawStringLights(ctx, w, h * 0.08, t, 20)
      drawStringLights(ctx, w, h * 0.84, t + 1.2, 20)
      break
    case 'sleigh': {
      drawMoon(ctx, w * 0.8, h * 0.24, 65 * s, t)
      const sx = ((t * 130) % (w + 460)) - 230
      drawFlyingSleigh(ctx, sx, h * 0.24 + Math.sin(t * 2) * 16, s * 0.85, t)
      break
    }
    case 'hearth': {
      const warm = ctx.createRadialGradient(w * 0.5, h * 0.85, 20, w * 0.5, h * 0.75, w * 0.45)
      warm.addColorStop(0, 'rgba(249, 115, 22, 0.45)')
      warm.addColorStop(1, 'rgba(249, 115, 22, 0)')
      ctx.fillStyle = warm
      ctx.fillRect(0, 0, w, h)
      break
    }
    case 'aurora': {
      const grad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.5)
      grad.addColorStop(0, 'rgba(16, 185, 129, 0)')
      grad.addColorStop(0.5, 'rgba(52, 211, 153, 0.28)')
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.moveTo(0, h * 0.35)
      for (let x = 0; x <= w; x += 36) {
        ctx.lineTo(x, h * 0.24 + Math.sin(x * 0.005 + t * 1.1) * 32)
      }
      ctx.lineTo(w, h * 0.52)
      ctx.lineTo(0, h * 0.52)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'santa':
      drawSantaCharacter(ctx, w * 0.16, h * 0.88, s * 0.9, t)
      drawSantaCharacter(ctx, w * 0.84, h * 0.88, s * 0.9, t + 1)
      break
    case 'newyear':
      drawMagicalSparkles(ctx, w, h, t, 32)
      break
  }

  drawSnowfall(ctx, w, h, t, 55, 0.75)

  // Elegant Framed Typography
  const frameW = Math.min(w * 0.72, 860 * s)
  const frameH = Math.min(h * 0.36, 250 * s)
  const fx = (w - frameW) / 2
  const fy = (h - frameH) / 2

  ctx.fillStyle = 'rgba(16, 24, 39, 0.58)'
  drawRoundedRect(ctx, fx, fy, frameW, frameH, 24 * s)
  ctx.fill()

  ctx.strokeStyle = cfg.accent
  ctx.globalAlpha = 0.55 + 0.2 * Math.sin(t * 2)
  ctx.lineWidth = 2.5 * s
  drawRoundedRect(ctx, fx, fy, frameW, frameH, 24 * s)
  ctx.stroke()
  ctx.globalAlpha = 1

  // Main Short Phrase
  const titleSize = Math.round(68 * s)
  ctx.font = `600 ${titleSize}px "Playfair Display", Georgia, serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#F5F2EA'
  ctx.shadowColor = 'rgba(217, 182, 111, 0.45)'
  ctx.shadowBlur = 18 * s
  ctx.fillText(cfg.phrase, w * 0.5, h * 0.5 - 18 * s)
  ctx.shadowBlur = 0

  // Subtle Subtitle
  const subSize = Math.round(20 * s)
  ctx.font = `500 ${subSize}px "Plus Jakarta Sans", system-ui, sans-serif`
  ctx.fillStyle = cfg.accent
  ctx.fillText(cfg.subtitle.toUpperCase(), w * 0.5, h * 0.5 + 46 * s)
}
