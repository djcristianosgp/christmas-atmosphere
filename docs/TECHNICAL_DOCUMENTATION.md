# Documentação Técnica — Christmas Atmosphere: Magic Experience

## 1. Visão Arquitetural

O **Christmas Atmosphere** foi evoluído como uma **experiência de decoração audiovisual contínua** para televisores, projetores e monitores, preservando a stack original (`React 19 + TypeScript + Vite 8 + Tailwind CSS v4`) sem introduzir bibliotecas externas pesadas.

A arquitetura obedece a uma separação estrita de responsabilidades:

| Camada | Módulos | Responsabilidade |
| :--- | :--- | :--- |
| **Catálogo & Universos** | `src/types/world.ts`, `src/types/scene.ts`, `src/data/worlds.ts`, `src/data/sceneMetadata.ts`, `src/services/mediaCatalogService.ts` | Definição dos 4 *Christmas Worlds*, enriquecimento contextual das 92 cenas e retrocompatibilidade integral com atmosferas existentes. |
| **Living Christmas (Efeitos)** | `src/features/effects/livingEffectsResolver.ts`, `src/features/effects/renderLivingEffects.ts`, `src/features/effects/LivingChristmasLayer.tsx` | Motor de atmosfera viva em Canvas 2D contextual por cena, sem acoplamento com a lógica de fila/seleção. |
| **Som & Ambiência** | `src/services/ambientAudioEngine.ts`, `src/hooks/useAmbientAudio.ts` | Sintetizador e mixer Web Audio API independente em 5 camadas (`music`, `fireplace`, `wind`, `bells`, `village`) com crossfade contínuo e bloqueio pré-interação. |
| **Reprodução & Imersão** | `src/features/player/AmbientPlayer.tsx`, `src/features/player/SceneRenderer.tsx`, `src/features/player/WorldPortalTransition.tsx`, `src/features/player/ChristmasImmersiveQuickPanel.tsx` | Reprodução contínua em duplo buffer (*true crossfade* sem telas vazias), portal de passagem entre universos e controles rápidos *Christmas Immersive* para TV/projetor. |
| **Qualidade & Hardware** | `src/hooks/useDeviceCapabilities.ts` | Detecção automática de hardware (`hardwareConcurrency`, `deviceMemory`, resolução) e respeito rigoroso a `prefers-reduced-motion`. |
| **Estado & Persistência** | `src/components/providers/AppStateProvider.tsx`, `src/hooks/useAppState.ts`, `src/services/storageService.ts` | Persistência local resiliente com migração transparente de estados legados e garantia de inicialização silenciosa (*cold-boot mute*). |

---

## 2. Os Quatro Universos (*Christmas Worlds*)

Cada atmosfera foi elevada a um universo completo em `src/data/worlds.ts`, mantendo seu `legacyAtmosphereId` para não quebrar favoritos ou sessões anteriores:

1. **`cozy-christmas` (*The Cozy Christmas* / `natal-aconchegante`)**:
   - Ritmo contemplativo (`22s`/cena, crossfade `1800ms`), color grading âmbar/ouro, áudio focado em lareira crepitante e música acolhedora.
2. **`enchanted-village` (*The Enchanted Village* / `vila-encantada`)**:
   - Ritmo tranquilo (`18s`/cena, crossfade `1500ms`), contraste azul alpino vs. luzes âmbar, neve em profundidade, fumaça de chaminés, vento suave e vilarejo distante.
3. **`magic-of-christmas` (*The Magic of Christmas* / `magia-do-natal`)**:
   - Ritmo encantado (`16s`/cena, crossfade `1300ms`), estrelas cadentes ocasionais, poeira luminosa, rastros mágicos e sinos de trenó.
4. **`holy-night` (*The Holy Night* / `natal-tradicional`)**:
   - Vigília contemplativa (`24s`/cena, crossfade `2200ms`), dourado celestial e safira profundo, brilhos suaves e sinos distantes de meia-noite.

---

## 3. Evolução do Modelo de Cenas e Efeitos Contextuais

A interface `Scene` (`src/types/scene.ts`) recebeu propriedades opcionais retrocompatíveis:
- `worldId`, `ambience`, `visualStyle`, `animationIntensity`, `transitionGroup`, `supportedEffects`, `ambientAudio`, `seamlessLoop` e `recommendedDuration`.

O resolvedor puro `resolveContextualEffects` (`src/features/effects/livingEffectsResolver.ts`) calcula a interseção entre `scene.supportedEffects` e `preferences.livingEffects`:
- **Cenas internas** (salas com lareira, oficina dos elfos, capelas com velas) **jamais** recebem neve caindo dentro do ambiente ou nuvens no teto; recebem apenas reflexos dourados, luzes suaves e micro-partículas compatíveis.
- **Cenas tipográficas (frases)** recebem amortecimento automático de partículas (`0.55x`) para preservar 100% da legibilidade.
- **Cenas sagradas externas** preservam serenidade sem nevasca artificial pesada.

---

## 4. Sistema de Som e Ambiência (Web Audio API)

Implementado em `AmbientAudioEngine` (`src/services/ambientAudioEngine.ts`) sem dependência de arquivos MP3 protegidos por direitos autorais:
- **5 Camadas Independentes**:
  - `music`: Progressões harmônicas originais por universo (celesta suave + pad aquecido filtrado). Pode ser desativada mantendo apenas os sons ambientes.
  - `fireplace`: Ruído rosa filtrado em grave quente + impulsos orgânicos de brasas e madeira crepitando.
  - `wind`: Brisa de inverno com filtro passa-faixa modulado por LFO lento (`0.085 Hz`).
  - `bells`: Sinos distantes harmônicos em intervalos espaçados.
  - `village`: Ambiência noturna suave com badaladas distantes ocasionais.
- **Garantias de Sessão**:
  - `AudioContext` só é instanciado/resumido mediante gesto explícito do usuário (`unlockFromUserGesture`).
  - Trocas de cena e universo modulam os nós existentes via `AudioParam.setTargetAtTime` (crossfade exponencial suave), **nunca duplicando osciladores ou faixas**.

---

## 5. Estabilidade e Performance em Exibição Prolongada

Projetado para rodar continuamente durante ceias e eventos de várias horas:
- **Zero vazamento de elementos de mídia**: Ao desmontar cenas de vídeo, `SceneRenderer` pausa, remove `src` e força `video.load()` para liberar buffers decodificados; o pré-carregador prepara **exclusivamente a próxima cena**.
- **Duplo Buffer Real no `AmbientPlayer`**: Durante o `crossfade`, a cena anterior permanece visível no plano inferior apenas pelo tempo exato da transição (`transitionDurationMs`) e é imediatamente desmontada após a conclusão.
- **Níveis de Qualidade (`QualityTier`)**:
  - `economico`: DPR limitado a `1.0`, orçamento de partículas reduzido (`0.45x`), taxa alvo de `30fps`, sem gradientes radiais extras.
  - `equilibrado`: DPR `1.5`, partículas `0.85x`, `60fps`.
  - `cinematografico`: DPR `2.0`, partículas `1.2x`, `60fps` e halos volumétricos completos.
  - `prefers-reduced-motion`: Suprime estrelas cadentes, rastros e balanço lateral, reduzindo a velocidade e a contagem de partículas automaticamente.

---

## 6. Validação e Testes de Reprodução Prolongada

Execute a suíte automatizada de verificação contínua, linter e build de produção:

```bash
npm run lint
npm test
npm run build
```

O arquivo `tests/prolongedPlayback.test.ts` valida:
1. Integridade dos 4 *Christmas Worlds* e metadados das 92 cenas.
2. Guardrails contextuais do *Living Christmas* e conformidade com `prefers-reduced-motion`.
3. Simulação de **1.200 transições consecutivas** sem repetição imediata e **8 horas simuladas de relógio Canvas (`t = 0..28800s`)** em todas as 92 cenas sem erros ou `NaN`.
4. Política de mudo inicial, independência de camadas sem música e ausência de vazamento de nós no motor de áudio.
5. Migração retrocompatível de preferências no `localStorage`.
