import type { QualityProfile } from '@/hooks/useDeviceCapabilities'
import type { LivingEffectsPreferences } from '@/types/preferences'
import type { Scene } from '@/types/scene'
import type { LivingEffectType } from '@/types/world'

export type LivingEffectGroup = 'snow' | 'lighting' | 'magic' | 'environment'

export interface LivingEffectMeta {
  id: LivingEffectType
  label: string
  description: string
  group: LivingEffectGroup
}

export const LIVING_EFFECT_CATALOG: LivingEffectMeta[] = [
  {
    id: 'snow',
    label: 'Neve em Profundidade',
    description: 'Flocos em múltiplas camadas com movimento natural e sem repetição artificial.',
    group: 'snow',
  },
  {
    id: 'twinklingLights',
    label: 'Luzes Natalinas Suaves',
    description: 'Pisca-pisca calmo em respiração dourada e âmbar.',
    group: 'lighting',
  },
  {
    id: 'goldenReflections',
    label: 'Reflexos Dourados',
    description: 'Halos quentes de lareira, velas e lanternas nas bordas da cena.',
    group: 'lighting',
  },
  {
    id: 'distantLights',
    label: 'Luzes Distantes na Vila',
    description: 'Pequenos pontos acesos pulsando discretamente no horizonte.',
    group: 'lighting',
  },
  {
    id: 'shootingStars',
    label: 'Estrelas Cadentes',
    description: 'Raras passagens luminosas cruzando o céu estrelado.',
    group: 'magic',
  },
  {
    id: 'luminousParticles',
    label: 'Partículas Luminosas',
    description: 'Poeira dourada flutuando lentamente pelo ar.',
    group: 'magic',
  },
  {
    id: 'sparkles',
    label: 'Pequenos Brilhos',
    description: 'Cintilações delicadas em pontos de luz e ornamentos.',
    group: 'magic',
  },
  {
    id: 'magicTrails',
    label: 'Rastros Mágicos Ocasionais',
    description: 'Fitas sutis de luz dourada em cenas de fantasia.',
    group: 'magic',
  },
  {
    id: 'chimneySmoke',
    label: 'Fumaça de Chaminés',
    description: 'Espirais translúcidas subindo suavemente sobre vilas e chalés.',
    group: 'environment',
  },
  {
    id: 'driftingClouds',
    label: 'Movimento de Nuvens',
    description: 'Véus noturnos deslizando lentamente pelo céu.',
    group: 'environment',
  },
  {
    id: 'softMist',
    label: 'Névoa Suave',
    description: 'Camada atmosférica rasa ampliando a sensação de profundidade.',
    group: 'environment',
  },
  {
    id: 'treeSway',
    label: 'Ramos de Pinheiro ao Vento',
    description: 'Enquadramento sutil de ramos nas extremidades com balanço suave.',
    group: 'environment',
  },
  {
    id: 'characterMotion',
    label: 'Respiração Viva de Luz',
    description: 'Micro-modulação de luz ambiente que acompanha a vida dos personagens.',
    group: 'environment',
  },
]

export interface ResolvedSceneEffects {
  activeEffects: Set<LivingEffectType>
  snowFlakeCount: number
  luminousParticleCount: number
  sparkleCount: number
  snowSpeedMultiplier: number
  magicAlphaMultiplier: number
}

/**
 * Pure resolver that intersects user preferences with the scene's supportedEffects
 * and adapts particle budgets to hardware quality & prefers-reduced-motion.
 */
export function resolveContextualEffects(
  scene: Scene,
  prefs: LivingEffectsPreferences,
  quality: QualityProfile,
): ResolvedSceneEffects {
  const activeEffects = new Set<LivingEffectType>()

  if (!prefs.enabled) {
    return {
      activeEffects,
      snowFlakeCount: 0,
      luminousParticleCount: 0,
      sparkleCount: 0,
      snowSpeedMultiplier: 0,
      magicAlphaMultiplier: 0,
    }
  }

  const supported = scene.supportedEffects ?? []
  for (const effect of supported) {
    if (!prefs.effects[effect]) continue
    // Suppress rapid transient effects when reduced motion is requested
    if (
      quality.prefersReducedMotion &&
      (effect === 'shootingStars' || effect === 'magicTrails' || effect === 'treeSway')
    ) {
      continue
    }
    if (effect === 'snow' && prefs.snowIntensity <= 0.02) continue
    if (
      (effect === 'shootingStars' ||
        effect === 'luminousParticles' ||
        effect === 'sparkles' ||
        effect === 'magicTrails') &&
      prefs.magicIntensity <= 0.02
    ) {
      continue
    }
    activeEffects.add(effect)
  }

  const isSubtleScene = scene.visualStyle === 'typography-editorial' || scene.ambience === 'sacred'
  const sceneDamping = isSubtleScene ? 0.55 : 1

  const snowFlakeCount = activeEffects.has('snow')
    ? Math.round(58 * prefs.snowIntensity * quality.particleMultiplier * sceneDamping)
    : 0

  const luminousParticleCount = activeEffects.has('luminousParticles')
    ? Math.round(22 * prefs.magicIntensity * quality.particleMultiplier * sceneDamping)
    : 0

  const sparkleCount = activeEffects.has('sparkles')
    ? Math.round(14 * prefs.magicIntensity * quality.particleMultiplier * sceneDamping)
    : 0

  return {
    activeEffects,
    snowFlakeCount,
    luminousParticleCount,
    sparkleCount,
    snowSpeedMultiplier: quality.prefersReducedMotion ? 0.15 : 0.65 + prefs.snowIntensity * 0.55,
    magicAlphaMultiplier: Math.min(1, 0.35 + prefs.magicIntensity * 0.65),
  }
}
