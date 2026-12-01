import { SCENES_CATALOG } from './scenes'
import type { Atmosphere } from '@/types/atmosphere'
import type { SceneCategoryId } from '@/types/scene'

function scenesForCategories(categories: SceneCategoryId[]): string[] {
  const set = new Set(categories)
  return SCENES_CATALOG.filter((s) => set.has(s.category)).map((s) => s.id)
}

export const ATMOSPHERES: Atmosphere[] = [
  {
    id: 'natal-aconchegante',
    name: 'Natal Aconchegante',
    subtitle: 'Lareiras, luzes quentes & árvores',
    description:
      'Ideal para ceias em família e salas de estar. Combina lareiras crepitantes, velas, elfos na cozinha e o brilho suave das árvores de Natal.',
    accentColor: '#D9B66F',
    previewImage: '/media/thumbnails/cozy-fireplace-hearth.jpg',
    categories: ['cozy', 'decorations'],
    sceneIds: scenesForCategories(['cozy', 'decorations']),
  },
  {
    id: 'vila-encantada',
    name: 'Vila Encantada',
    subtitle: 'Vilas nevadas & paisagens de inverno',
    description:
      'Transporta o ambiente para vilarejos alpinos iluminados, carrossel mágico, trem expresso, pinguins e florestas sob neve serena.',
    accentColor: '#60A5FA',
    previewImage: '/media/thumbnails/villages-alpine-lights.jpg',
    categories: ['villages', 'winter'],
    sceneIds: scenesForCategories(['villages', 'winter']),
  },
  {
    id: 'magia-do-natal',
    name: 'Magia do Natal',
    subtitle: 'Papai Noel, renas & celebração',
    description:
      'Perfeito para confraternizações e momentos festivos. Oficina dos elfos, trenós no céu, quebra-nozes e globo de neve mágico.',
    accentColor: '#B83232',
    previewImage: '/media/thumbnails/santa-midnight-sleigh.jpg',
    categories: ['santa', 'decorations'],
    sceneIds: scenesForCategories(['santa', 'decorations']),
  },
  {
    id: 'natal-tradicional',
    name: 'Natal Tradicional',
    subtitle: 'Estrela de Belém & cenários clássicos',
    description:
      'Atmosfera contemplativa para encontros religiosos, missas e noites de vigília com anjos, presépios e velas do Advento.',
    accentColor: '#164B36',
    previewImage: '/media/thumbnails/traditional-star-of-bethlehem.jpg',
    categories: ['traditional', 'cozy'],
    sceneIds: scenesForCategories(['traditional']),
  },
]
