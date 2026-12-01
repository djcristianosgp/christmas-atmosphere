import type { Scene } from '@/types/scene'

const makeScene = (
  id: string,
  name: string,
  description: string,
  category: Scene['category'],
  tags: string[],
  resolution: Scene['resolution'] = '3840x2160',
): Scene => ({
  id,
  name,
  description,
  category,
  filePath: `/media/scenes/${category}/${id}.json`,
  thumbnailPath: `/media/thumbnails/${id}.jpg`,
  durationSeconds: 12,
  resolution,
  format: 'scene2d',
  tags,
})

export const EXTRA_SCENES_CATALOG: Scene[] = [
  // 1. Cozy (+8)
  makeScene('cozy-dinner-table', 'Sala da Ceia Iluminada', 'Lareira acesa, árvore cintilante e presentes preparados para a noite de Natal.', 'cozy', ['ceia', 'lareira', 'presentes']),
  makeScene('cozy-santa-armchair', 'Visita do Papai Noel na Sala', 'Papai Noel acenando ao lado da lareira quente e da árvore iluminada.', 'cozy', ['papai noel', 'sala', 'lareira']),
  makeScene('cozy-wooden-cabin', 'Chalé da Floresta Nevada', 'Interior acolhedor com lareira, neve suave e cervo encantado.', 'cozy', ['chalé', 'madeira', 'cervo']),
  makeScene('cozy-library-nook', 'Biblioteca Natalina', 'Quebra-nozes em guarda entre luzes douradas e fogo crepitante.', 'cozy', ['biblioteca', 'quebra-nozes', 'aconchego']),
  makeScene('cozy-gingerbread-kitchen', 'Cozinha dos Elfos', 'Elfos festivos preparando doces e presentes sob luzes coloridas.', 'cozy', ['elfos', 'cozinha', 'alegria']),
  makeScene('cozy-snowy-porch', 'Varanda Sob o Luar', 'Boneco de neve acenando na varanda iluminada por cordões de luz.', 'cozy', ['varanda', 'boneco de neve', 'luar']),
  makeScene('cozy-grand-piano', 'Melodia de Natal', 'Anjo dourado flutuando suavemente diante da lareira e pinheiro.', 'cozy', ['anjo', 'música', 'lareira']),
  makeScene('cozy-playful-gifts', 'Manhã dos Presentes', 'Elfo e Quebra-nozes celebrando ao redor da árvore cheia de caixas.', 'cozy', ['presentes', 'elfo', 'árvore']),

  // 2. Villages (+8)
  makeScene('villages-christmas-market', 'Mercado de Natal na Praça', 'Vila iluminada com boneco de neve, elfo e luzes festivas.', 'villages', ['mercado', 'vila', 'praça']),
  makeScene('villages-express-train', 'Expresso Polar da Vila', 'Trem natalino soltando fumaça pelas casas nevadas sob a lua cheia.', 'villages', ['trem', 'vila', 'neve']),
  makeScene('villages-sweet-bakery', 'Confeitaria Encantada', 'Casinhas iluminadas com estrelas cintilantes e elfo festivo.', 'villages', ['confeitaria', 'luzes', 'vila']),
  makeScene('villages-chapel-snow', 'Capela da Vila Nevada', 'Estrela de Belém brilhando sobre os telhados cobertos de neve.', 'villages', ['capela', 'estrela', 'vila']),
  makeScene('villages-stone-bridge', 'Ponte do Vale Nevado', 'Trenó cruzando o céu acima da ponte e do cervo na neve.', 'villages', ['ponte', 'trenó', 'vale']),
  makeScene('villages-magic-carousel', 'Carrossel Mágico da Praça', 'Carrossel natalino girando com luzes quentes e neve caindo.', 'villages', ['carrossel', 'praça', 'magia']),
  makeScene('villages-railway-station', 'Estação Ferroviária de Inverno', 'Trem carregado de presentes chegando à estação iluminada.', 'villages', ['estação', 'trem', 'presentes']),
  makeScene('villages-hillside-cottages', 'Casinhas da Colina', 'Vilarejo colorido sob neve serena com pinguim visitante.', 'villages', ['colina', 'casas', 'pinguim']),

  // 3. Santa (+9)
  makeScene('santa-elf-workshop', 'Oficina Mágica dos Elfos', 'Papai Noel e dois elfos preparando os brinquedos do Natal.', 'santa', ['oficina', 'elfos', 'papai noel']),
  makeScene('santa-chimney-magic', 'Noite das Chaminés', 'Trenó voando sobre os telhados nevados enquanto Papai Noel acena.', 'santa', ['chaminé', 'trenó', 'telhados']),
  makeScene('santa-city-flyover', 'Voo Sobre a Cidade', 'Renas e trenó cortando o céu estrelado com rastro dourado.', 'santa', ['cidade', 'voo', 'renas']),
  makeScene('santa-reindeer-meadow', 'Bosque das Renas', 'Papai Noel cuidando das renas em uma clareira nevada.', 'santa', ['renas', 'bosque', 'papai noel']),
  makeScene('santa-north-pole-list', 'Lista do Polo Norte', 'Papai Noel e elfo conferindo os presentes sob estrelas brilhantes.', 'santa', ['polo norte', 'lista', 'elfo']),
  makeScene('santa-dancing-duo', 'Dança da Alegria Natalina', 'Papai Noel e boneco de neve comemorando sob pisca-piscas.', 'santa', ['dança', 'boneco de neve', 'alegria']),
  makeScene('santa-toy-express', 'Expresso dos Brinquedos', 'Trem cheio de caixas douradas e Papai Noel acenando.', 'santa', ['trem', 'brinquedos', 'papai noel']),
  makeScene('santa-teddy-factory', 'Fábrica de Sonhos', 'Elfos animados trabalhando sob cordões de luzes douradas.', 'santa', ['fábrica', 'elfos', 'sonhos']),
  makeScene('santa-snow-parade', 'Desfile Mágico de Natal', 'Trenó no céu, trem na neve, Papai Noel e Quebra-nozes juntos.', 'santa', ['desfile', 'trem', 'trenó']),

  // 4. Decorations (+8)
  makeScene('decorations-golden-bells', 'Sinos Dourados da Festa', 'Luzes quentes, estrelas mágicas e árvore ricamente decorada.', 'decorations', ['sinos', 'dourado', 'luzes']),
  makeScene('decorations-nutcracker-guard', 'Guarda do Quebra-Nozes', 'Soldado Quebra-nozes ao lado da árvore iluminada por faíscas.', 'decorations', ['quebra-nozes', 'soldado', 'árvore']),
  makeScene('decorations-crystal-stars', 'Estrelas de Cristal', 'Chuva de estrelas cintilantes e flocos de neve luminosos.', 'decorations', ['cristal', 'estrelas', 'neve']),
  makeScene('decorations-embroidered-stockings', 'Meias Bordadas na Lareira', 'Meias natalinas balançando sobre o fogo suave da lareira.', 'decorations', ['meias', 'lareira', 'enfeites']),
  makeScene('decorations-advent-crown', 'Coroa Iluminada', 'Anjo guardião sobre cordões de luz e brilho esmeralda.', 'decorations', ['coroa', 'anjo', 'esmeralda']),
  makeScene('decorations-candy-cane-bow', 'Laços Rubi & Doces', 'Elfo vermelho em cenário festivo com luzes e árvore.', 'decorations', ['laços', 'vermelho', 'elfo']),
  makeScene('decorations-magic-snowglobe', 'Globo de Neve Mágico', 'Árvore de Natal viva dentro de um globo de cristal nevado.', 'decorations', ['globo de neve', 'cristal', 'magia']),
  makeScene('decorations-light-waterfall', 'Cascata de Luzes Douradas', 'Pinheiro central envolto em estrelas e luzes cintilantes.', 'decorations', ['cascata', 'luzes', 'árvore']),

  // 5. Winter (+9)
  makeScene('winter-skating-penguins', 'Pinguins no Lago Gelado', 'Pinguim e boneco de neve brincando sob o luar de inverno.', 'winter', ['pinguins', 'gelo', 'boneco de neve']),
  makeScene('winter-forest-deer', 'Cervos na Floresta Silenciosa', 'Cervo sereno entre pinheiros nevados sob a lua cheia.', 'winter', ['cervo', 'floresta', 'neve']),
  makeScene('winter-mountain-cabin', 'Cabana na Montanha', 'Casinhas aquecidas na montanha enquanto neva suavemente.', 'winter', ['montanha', 'cabana', 'neve']),
  makeScene('winter-snowman-friends', 'Amigos da Neve', 'Boneco de neve e pinguim celebrando sob flocos brilhantes.', 'winter', ['boneco de neve', 'pinguim', 'amizade']),
  makeScene('winter-moonlit-waterfall', 'Vale Gelado ao Luar', 'Cenário prateado com lua cheia, estrelas e cervo elegante.', 'winter', ['luar', 'vale', 'cervo']),
  makeScene('winter-giant-pines', 'Pinheiros Gigantes', 'Floresta profunda coberta de neve fresca e calma.', 'winter', ['pinheiros', 'floresta', 'inverno']),
  makeScene('winter-husky-trail', 'Trilha Polar Mágica', 'Trenó no horizonte estrelado e pinguim na trilha gelada.', 'winter', ['polar', 'trenó', 'pinguim']),
  makeScene('winter-cardinal-branch', 'Manhã de Dezembro', 'Pinheiros nevados, estrelas e boneco de neve acolhedor.', 'winter', ['dezembro', 'neve', 'manhã']),
  makeScene('winter-polar-constellations', 'Constelações Polares', 'Céu profundo estrelado com trenó cruzando a noite polar.', 'winter', ['constelações', 'estrelas', 'polar']),

  // 6. Traditional (+8)
  makeScene('traditional-golden-angels', 'Anjos Mensageiros', 'Anjo dourado tocando trombeta sob a luz da Estrela de Belém.', 'traditional', ['anjos', 'trombeta', 'estrela']),
  makeScene('traditional-three-wise-men', 'Jornada Sob a Estrela', 'Céu noturno guiado pela grande Estrela de Belém.', 'traditional', ['reis magos', 'estrela', 'fé']),
  makeScene('traditional-manger-light', 'Luz da Manjedoura', 'Noite serena iluminada pela estrela dourada e anjo guardião.', 'traditional', ['manjedoura', 'anjo', 'luz']),
  makeScene('traditional-cathedral-glass', 'Vitral Celestial', 'Tonalidades de safira e ouro com anjo e estrela radiante.', 'traditional', ['vitral', 'catedral', 'ouro']),
  makeScene('traditional-midnight-bells', 'Sinos da Meia-Noite', 'Vila tranquila sob a Estrela de Belém na noite de vigília.', 'traditional', ['meia-noite', 'vigília', 'vila']),
  makeScene('traditional-chapel-candles', 'Vigília das Velas', 'Chamas acolhedoras e presença angelical em paz profunda.', 'traditional', ['velas', 'vigília', 'paz']),
  makeScene('traditional-starry-choir', 'Coro Sob as Estrelas', 'Noite nevada com anjo e estrelas cintilantes de esperança.', 'traditional', ['coro', 'estrelas', 'esperança']),
  makeScene('traditional-peace-dove', 'Noite de Paz', 'Brilho esmeralda e dourado celebrando a harmonia do Natal.', 'traditional', ['paz', 'harmonia', 'natal']),
]
