import type { ChristmasWorld, WorldId } from '@/types/world'

export const CHRISTMAS_WORLDS: ChristmasWorld[] = [
  {
    id: 'cozy-christmas',
    legacyAtmosphereId: 'natal-aconchegante',
    numberLabel: 'WORLD 01',
    titleEn: 'The Cozy Christmas',
    name: 'Natal Aconchegante',
    subtitle: 'Lareiras, chalés iluminados, velas & calor em família',
    description:
      'Um refúgio acolhedor iluminado por lareiras crepitantes, janelas com velas, árvores douradas, presentes e neve serena lá fora — perfeito para ceias e reuniões familiares.',
    visualDirection: 'Luzes quentes, tons dourados, vermelho profundo e verde pinheiro.',
    elements: [
      'Lareiras',
      'Chalés',
      'Árvores iluminadas',
      'Janelas com velas',
      'Presentes',
      'Decorações',
      'Neve lá fora',
    ],
    accentColor: '#E5A952',
    previewImage: '/media/thumbnails/cozy-fireplace-hearth.jpg',
    pacing: 'contemplative',
    recommendedSceneDurationSeconds: 22,
    recommendedTransitionMs: 1800,
    visualGrade: {
      tintColor: 'rgba(229, 154, 70, 0.08)',
      horizonColor: 'rgba(42, 22, 16, 0.24)',
      glowColor: 'rgba(217, 182, 111, 0.16)',
      vignetteOpacity: 0.22,
    },
    defaultAudioCue: {
      musicMood: 'cozy-christmas',
      layers: {
        fireplace: 0.72,
        wind: 0.18,
        bells: 0.14,
        village: 0.08,
      },
    },
    defaultEffects: {
      snowIntensity: 0.45,
      magicIntensity: 0.35,
      lightingEnabled: true,
      environmentEnabled: true,
    },
  },
  {
    id: 'enchanted-village',
    legacyAtmosphereId: 'vila-encantada',
    numberLabel: 'WORLD 02',
    titleEn: 'The Enchanted Village',
    name: 'Vila Encantada',
    subtitle: 'Vilarejos nevados, praças iluminadas, trem & carrossel',
    description:
      'Um vilarejo europeu coberto de neve fresca, com casas iluminadas por luz âmbar, praças decoradas, carrossel dourado, trem expresso e florestas silenciosas ao horizonte.',
    visualDirection: 'Azul profundo, branco de neve, luz âmbar e detalhes dourados.',
    elements: [
      'Casas iluminadas',
      'Praças decoradas',
      'Trem natalino',
      'Carrossel',
      'Florestas',
      'Neve',
      'Personagens ao longe',
    ],
    accentColor: '#60A5FA',
    previewImage: '/media/thumbnails/villages-alpine-lights.jpg',
    pacing: 'tranquil',
    recommendedSceneDurationSeconds: 18,
    recommendedTransitionMs: 1500,
    visualGrade: {
      tintColor: 'rgba(56, 189, 248, 0.06)',
      horizonColor: 'rgba(15, 35, 66, 0.26)',
      glowColor: 'rgba(245, 158, 11, 0.14)',
      vignetteOpacity: 0.2,
    },
    defaultAudioCue: {
      musicMood: 'enchanted-village',
      layers: {
        fireplace: 0.1,
        wind: 0.48,
        bells: 0.36,
        village: 0.55,
      },
    },
    defaultEffects: {
      snowIntensity: 0.7,
      magicIntensity: 0.4,
      lightingEnabled: true,
      environmentEnabled: true,
    },
  },
  {
    id: 'magic-of-christmas',
    legacyAtmosphereId: 'magia-do-natal',
    numberLabel: 'WORLD 03',
    titleEn: 'The Magic of Christmas',
    name: 'Magia do Natal',
    subtitle: 'Papai Noel, renas, oficina dos elfos & fantasia estelar',
    description:
      'A fantasia encantada do Natal ganha vida com o voo do trenó sob o céu estrelado, a oficina dos elfos, presentes dourados, estrelas cadentes e poeira mágica luminosa.',
    visualDirection: 'Verde, vermelho, dourado e iluminação cinematográfica.',
    elements: [
      'Papai Noel',
      'Renas',
      'Trenó',
      'Oficina dos elfos',
      'Presentes',
      'Céu estrelado',
      'Elementos mágicos',
    ],
    accentColor: '#D14343',
    previewImage: '/media/thumbnails/santa-midnight-sleigh.jpg',
    pacing: 'dynamic',
    recommendedSceneDurationSeconds: 16,
    recommendedTransitionMs: 1300,
    visualGrade: {
      tintColor: 'rgba(184, 50, 50, 0.06)',
      horizonColor: 'rgba(19, 28, 56, 0.22)',
      glowColor: 'rgba(251, 191, 36, 0.18)',
      vignetteOpacity: 0.18,
    },
    defaultAudioCue: {
      musicMood: 'magic-of-christmas',
      layers: {
        fireplace: 0.16,
        wind: 0.34,
        bells: 0.62,
        village: 0.26,
      },
    },
    defaultEffects: {
      snowIntensity: 0.55,
      magicIntensity: 0.75,
      lightingEnabled: true,
      environmentEnabled: true,
    },
  },
  {
    id: 'holy-night',
    legacyAtmosphereId: 'natal-tradicional',
    numberLabel: 'WORLD 04',
    titleEn: 'The Holy Night',
    name: 'Noite Sagrada',
    subtitle: 'Presépio, Estrela de Belém, anjos & vigília contemplativa',
    description:
      'Uma experiência serena, tradicional e reverente guiada pelo brilho da Estrela de Belém, presépio iluminado, anjos mensageiros, velas do Advento e paisagens sagradas.',
    visualDirection: 'Dourado celestial, azul profundo, luz suave e cores naturais.',
    elements: [
      'Presépio',
      'Estrela de Belém',
      'Céu estrelado',
      'Anjos',
      'Velas',
      'Paisagens de Belém',
    ],
    accentColor: '#EAB308',
    previewImage: '/media/thumbnails/traditional-star-of-bethlehem.jpg',
    pacing: 'sacred',
    recommendedSceneDurationSeconds: 24,
    recommendedTransitionMs: 2200,
    visualGrade: {
      tintColor: 'rgba(234, 179, 8, 0.07)',
      horizonColor: 'rgba(23, 37, 84, 0.28)',
      glowColor: 'rgba(254, 243, 199, 0.16)',
      vignetteOpacity: 0.24,
    },
    defaultAudioCue: {
      musicMood: 'holy-night',
      layers: {
        fireplace: 0.08,
        wind: 0.25,
        bells: 0.48,
        village: 0.12,
      },
    },
    defaultEffects: {
      snowIntensity: 0.2,
      magicIntensity: 0.5,
      lightingEnabled: true,
      environmentEnabled: true,
    },
  },
]

const WORLD_BY_ID = new Map<WorldId, ChristmasWorld>(
  CHRISTMAS_WORLDS.map((w) => [w.id, w]),
)

const WORLD_BY_LEGACY = new Map<string, ChristmasWorld>(
  CHRISTMAS_WORLDS.map((w) => [w.legacyAtmosphereId, w]),
)

export function getWorldById(id: string | null | undefined): ChristmasWorld | undefined {
  if (!id) return undefined
  return WORLD_BY_ID.get(id as WorldId) ?? WORLD_BY_LEGACY.get(id)
}
