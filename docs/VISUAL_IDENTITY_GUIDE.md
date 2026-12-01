# Guia de Identidade Visual — Christmas Atmosphere: Magic Experience

> **Propósito Artístico**: Transformar qualquer televisor, projetor ou monitor em uma **janela viva para um universo de Natal**, transmitindo aconchego, encantamento, nostalgia e contemplação — com acabamento cinematográfico superior a ilustrações genéricas.

---

## 1. Paleta de Cores Cinematográfica

### Paleta Mestre do Produto (UI & Atmosfera Global)

| Token | Hex | Papel Visual |
| :--- | :--- | :--- |
| **Midnight Nocturne** | `#0B1220` | Fundo principal profundo, evita brilho excessivo em salas escuras |
| **Deep Slate Indigo** | `#101827` | Superfícies secundárias, cartões translúcidos e céu de meia-noite |
| **Champagne Gold** | `#D9B66F` | Acento nobre principal, tipografia de destaque, bordas de luz e foco de TV |
| **Hearth Amber** | `#E59A46` | Luz quente de lareiras, janelas acesas, velas e lanternas |
| **Velvet Crimson** | `#9E2A2B` | Vermelho natalino profundo e cinematográfico (nunca saturado/neon) |
| **Evergreen Pine** | `#164B36` | Verde pinheiro clássico para folhagens, guirlandas e detalhes tradicionais |
| **Warm Ivory Snow** | `#F5F2EA` | Branco suave aquecido para leitura confortável e neve iluminada |

### Sub-Paletas dos Quatro Universos (*Christmas Worlds*)

1. **WORLD 01 — The Cozy Christmas**
   - Dominância: Âmbar de lareira (`#E59A46`), Ouro suave (`#D9B66F`), Vermelho veludo (`#9E2A2B`), Pinheiro escuro (`#164B36`), Madeira quente (`#2A1610`).
   - Temperatura: Quente (`2700K`–`3200K`), sombras aveludadas em marrom-escuro e vinho.
2. **WORLD 02 — The Enchanted Village**
   - Dominância: Azul alpino profundo (`#0F2342`), Branco de neve lunar (`#EEF4FA`), Luz âmbar de janelas (`#F59E0B`), Detalhes dourados (`#D9B66F`).
   - Temperatura: Contraste complementar clássico *frio luar vs. janelas quentes*.
3. **WORLD 03 — The Magic of Christmas**
   - Dominância: Verde festivo (`#165B3D`), Rubi mágico (`#B83232`), Ouro estelar (`#FBBF24`), Céu índigo-aurora (`#131C38`).
   - Temperatura: Cinematográfica vibrante porém controlada, com brilhos dourados e poeira estelar.
4. **WORLD 04 — The Holy Night**
   - Dominância: Dourado celestial (`#EAB308`), Safira profundo (`#172554`), Luz de vela sagrada (`#FEF3C7`), Tons naturais de pedra e oliva (`#3F3A2E`).
   - Temperatura: Serena, reverente e contemplativa, guiada por luz radial suave.

---

## 2. Direção de Iluminação

- **Contraste Quente-Frio (Chiaroscuro Natalino)**: Toda cena combina uma fonte primária acolhedora (lareira, vela, janela, Estrela de Belém, lanternas) com um ambiente noturno calmo e profundo.
- **Halos Volumétricos Suaves**: Fontes de luz nunca possuem bordas duras isoladas; são envolvidas por gradientes radiais suaves (`radial-gradient`) que simulam difusão óptica na névoa de inverno.
- **Vinheta Cinematográfica**: Escurecimento sutil de `12%` a `22%` nas extremidades do quadro (`16:9`) para conduzir o olhar ao centro narrativo e integrar as bordas da TV ao ambiente físico da sala.
- **Reflexos Dourados Discretos**: Superfícies como neve fresca, gelo, ornamentos metálicos e vidro recebem reflexos especulares suaves de baixa frequência.

---

## 3. Tipografia

- **Títulos e Assinatura Editorial (`--font-display`)**: `'Playfair Display', Georgia, serif`
  - Evoca livros clássicos de contos de Natal, cartazes de cinema de animação e convites tradicionais.
  - Uso: Nomes dos *Christmas Worlds*, títulos heroicos, cartões de passagem entre universos e cenas de mensagens natalinas.
- **Interface, Controles de TV e Legibilidade (`--font-sans`)**: `'Plus Jakarta Sans', system-ui, sans-serif`
  - Geometria humanista de alta legibilidade a **3–5 metros de distância** (padrão *10-foot UI* para Smart TVs e projetores).
  - Uso: Controles rápidos do *Christmas Immersive*, indicadores discretos, rótulos de áudio e filtros.
- **Regras de Escala para TV**:
  - Controles interativos mínimos de `44px`–`56px` de altura.
  - Foco visível em dourado (`3px solid #D9B66F`) para navegação por controle remoto ou teclado.

---

## 4. Composição e Profundidade

Cada cenário e apresentação visual obedece à construção em **três planos de profundidade**:

1. **Primeiro Plano (Foreground — 10% a 15%)**:
   - Elementos de enquadramento suaves (ramos de pinheiro, parapeito de janela, silhuetas laterais ou flocos de neve maiores em leve *bokeh* translúcido).
   - Nunca obstrui o ponto focal.
2. **Plano Médio (Midground — Centro Narrativo)**:
   - O coração da cena: a lareira crepitante, o chalé iluminado, o trenzinho cruzando a vila, a oficina dos elfos ou o presépio sob a estrela.
3. **Plano de Fundo (Background — Atmosfera Infinita)**:
   - Montanhas nevadas em perspectiva atmosférica, céu estrelado profundo, aurora suave, nuvens lentas e luzes distantes de vilarejos no horizonte.

---

## 5. Estilo de Personagens

- **Inspiração em Animação 2D Clássica Europeia**: Silhuetas reconhecíveis e amigáveis, volumes arredondados, proporções acolhedoras e paleta harmonizada com o cenário (sem contornos pretos agressivos).
- **Iluminação Integrada**: Personagens (Papai Noel, elfos, renas, anjos, quebra-nozes, animais da floresta) recebem a luz quente da cena (ex.: reflexo âmbar da lareira ou luar prateado).
- **Atuação Sutil (*Living Micro-Motion*)**: Movimentos respiratórios calmos, acenos suaves, balanço leve e caminhada serena — jamais gestos frenéticos que roubem a atenção da conversa familiar.

---

## 6. Movimento e Sistema *Living Christmas*

- **Curvas Naturais**: Todo movimento utiliza funções harmônicas suaves (`sin`/`cos` defasados em múltiplas frequências) para evitar loops mecânicos perceptíveis.
- **Orçamento Visual Disciplinado**:
  - Neve em 3 camadas de profundidade com deriva orgânica de vento.
  - Estrelas cadentes raras e poéticas (intervalos espaçados, duração curta e rastro suave).
  - Fumaça de chaminé ascendente em espiral lenta e translúcida.
  - Luzes piscando em respiração senoidal lenta (nunca estroboscópica).
- **Contextualidade Estrita**: Cenas internas não recebem nevasca sobre a sala; cenas sagradas de Belém preservam atmosfera contemplativa sem excesso de partículas.
- **Acessibilidade (`prefers-reduced-motion`)**: Quando ativo no sistema operacional, partículas velozes, estrelas cadentes e deslocamentos laterais são automaticamente suavizados ou desativados.

---

## 7. Transições Cinematográficas

- **Entre Cenas do Mesmo Universo**: *True Dual-Buffer Crossfade* (`1200ms`–`2200ms`), onde a cena anterior dissolve suavemente enquanto a nova cena emerge — zero telas pretas vazias ou cortes secos.
- **Entre Universos Diferentes (*World Passage Portal*)**:
  - Passagem sensorial de `2200ms` com véu atmosférico tingido pela cor de luz do novo universo, partículas douradas sutis e assinatura tipográfica discreta apresentando o novo mundo (*ex.: "World 02 • The Enchanted Village"*), sincronizada ao crossfade das camadas de áudio ambiente.
