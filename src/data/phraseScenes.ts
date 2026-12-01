import type { Scene } from '@/types/scene'

const makePhraseScene = (
  id: string,
  name: string,
  description: string,
  category: Scene['category'],
  tags: string[],
): Scene => ({
  id,
  name,
  description,
  category,
  filePath: `/media/scenes/${category}/${id}.json`,
  thumbnailPath: `/media/thumbnails/${id}.jpg`,
  durationSeconds: 12,
  resolution: '3840x2160',
  format: 'scene2d',
  tags: ['frase', 'mensagem', ...tags],
})

export const PHRASE_SCENES_CATALOG: Scene[] = [
  makePhraseScene('phrase-feliz-natal', 'Mensagem: Feliz Natal', 'Tipografia elegante com árvores iluminadas e neve suave.', 'decorations', ['feliz natal']),
  makePhraseScene('phrase-paz-e-luz', 'Mensagem: Paz & Luz', 'Mensagem contemplativa sob a Estrela de Belém cintilante.', 'traditional', ['paz', 'luz']),
  makePhraseScene('phrase-noite-de-amor', 'Mensagem: Noite de Amor', 'Moldura rubi e dourada com velas acesas em movimento.', 'cozy', ['amor', 'velas']),
  makePhraseScene('phrase-boas-festas', 'Mensagem: Boas Festas', 'Cordões de luzes quentes emoldurando votos de celebração.', 'decorations', ['boas festas']),
  makePhraseScene('phrase-magia-no-ar', 'Mensagem: Magia no Ar', 'Trenó e renas cruzando o céu atrás da frase natalina.', 'santa', ['magia', 'trenó']),
  makePhraseScene('phrase-gratidao-uniao', 'Mensagem: Gratidão & União', 'Brilho âmbar acolhedor ideal para momentos em família.', 'cozy', ['gratidão', 'família']),
  makePhraseScene('phrase-esperanca', 'Mensagem: Brilhe a Esperança', 'Aurora boreal esmeralda acompanhando mensagem inspiradora.', 'winter', ['esperança', 'aurora']),
  makePhraseScene('phrase-alegria', 'Mensagem: Alegria de Celebrar', 'Papai Noel acenando em cenário festivo vermelho e dourado.', 'santa', ['alegria', 'festa']),
  makePhraseScene('phrase-ano-novo', 'Mensagem: Próspero Ano Novo', 'Chuva de estrelas douradas celebrando o novo ciclo.', 'decorations', ['ano novo', 'estrelas']),
]
