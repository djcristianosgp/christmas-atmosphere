import type { Atmosphere } from '@/types/atmosphere'

export const ATMOSPHERES: Atmosphere[] = [
  {
    id: 'natal-aconchegante',
    name: 'Natal Aconchegante',
    subtitle: 'Lareiras, luzes quentes & árvores',
    description:
      'Ideal para ceias em família e salas de estar. Combina lareiras crepitantes, velas e o brilho suave das árvores de Natal.',
    accentColor: '#D9B66F',
    previewImage: '/media/thumbnails/cozy-fireplace-hearth.jpg',
    categories: ['cozy', 'decorations'],
    sceneIds: [
      'cozy-fireplace-hearth',
      'cozy-pine-tree-glow',
      'cozy-candlelight-window',
      'decorations-golden-ornaments',
      'decorations-bokeh-garland',
    ],
  },
  {
    id: 'vila-encantada',
    name: 'Vila Encantada',
    subtitle: 'Vilas nevadas & paisagens de inverno',
    description:
      'Transporta o ambiente para vilarejos alpinos iluminados, ruas com lanternas antigas e florestas sob neve serena.',
    accentColor: '#60A5FA',
    previewImage: '/media/thumbnails/villages-alpine-lights.jpg',
    categories: ['villages', 'winter'],
    sceneIds: [
      'villages-alpine-lights',
      'villages-snowy-square',
      'villages-lantern-street',
      'winter-silent-snowfall',
      'winter-northern-lights',
      'winter-frozen-lake',
    ],
  },
  {
    id: 'magia-do-natal',
    name: 'Magia do Natal',
    subtitle: 'Papai Noel, renas & celebração',
    description:
      'Perfeito para confraternizações e momentos festivos com crianças. Trenós no céu, presentes dourados e guirlandas vibrantes.',
    accentColor: '#B83232',
    previewImage: '/media/thumbnails/santa-midnight-sleigh.jpg',
    categories: ['santa', 'decorations'],
    sceneIds: [
      'santa-midnight-sleigh',
      'santa-reindeer-aurora',
      'santa-golden-gifts',
      'decorations-festive-wreath',
      'decorations-golden-ornaments',
    ],
  },
  {
    id: 'natal-tradicional',
    name: 'Natal Tradicional',
    subtitle: 'Estrela de Belém & cenários clássicos',
    description:
      'Atmosfera contemplativa para encontros religiosos, missas e noites de vigília com presépios e velas do Advento.',
    accentColor: '#164B36',
    previewImage: '/media/thumbnails/traditional-star-of-bethlehem.jpg',
    categories: ['traditional', 'cozy'],
    sceneIds: [
      'traditional-star-of-bethlehem',
      'traditional-nativity-glow',
      'traditional-sacred-candles',
      'cozy-candlelight-window',
    ],
  },
]
