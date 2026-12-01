# Christmas Atmosphere — Magic Experience

Experiência audiovisual natalina imersiva construída em **React, TypeScript, Vite e Tailwind CSS** para transformar televisores, projetores e monitores em verdadeiras **janelas vivas para um universo de Natal** durante ceias familiares, eventos, igrejas e confraternizações.

---

## Principais Sistemas

- **Christmas Worlds (4 Universos Temáticos)**:
  1. **World 01 — The Cozy Christmas** (*Natal Aconchegante*): Lareiras, chalés, velas, árvores iluminadas e ritmo contemplativo.
  2. **World 02 — The Enchanted Village** (*Vila Encantada*): Vilarejos alpinos nevados, praças iluminadas, trem natalino e carrossel.
  3. **World 03 — The Magic of Christmas** (*Magia do Natal*): Papai Noel, renas, oficina dos elfos, estrelas cadentes e fantasia luminosa.
  4. **World 04 — The Holy Night** (*Noite Sagrada*): Presépio, Estrela de Belém, anjos e vigília tradicional serena.
- **Living Christmas (Atmosfera Viva Contextual)**:
  - Neve natural em múltiplas camadas de profundidade, luzes piscando suavemente, reflexos dourados, luzes distantes, estrelas cadentes, partículas luminosas, fumaça de chaminés, nuvens lentas, névoa suave e balanço sutil de pinheiros.
  - Efeitos aplicados **contextualmente** conforme cada cena (`supportedEffects`) e configuráveis individualmente.
- **Sistema Independente de Som e Ambiência (Web Audio API)**:
  - Música instrumental natalina opcional por universo + camadas independentes de **Lareira**, **Vento Suave**, **Sinos Distantes** e **Vilarejo**.
  - Crossfade suave entre cenas e universos, sem cortes abruptos, sem duplicação de faixas e sempre iniciado somente após interação explícita do usuário.
- **Modo Christmas Immersive & TV Mode**:
  - Tela cheia prioritária sem menus distrativos, ocultação automática de controles e cursor, crossfade real em duplo buffer (zero telas vazias) e transição especial de passagem ao alternar entre universos.
  - Painel rápido **Christmas Immersive** (`Tecla I`) para ajustar neve, efeitos mágicos, camadas de som, velocidade, duração, transições e qualidade (`Automática`, `Econômico`, `Equilibrado`, `Cinematográfico`).
  - Respeito integral a `prefers-reduced-motion`.
- **Biblioteca (92 Cenas) & Criador de Apresentações**:
  - Filtros por **Universo**, **Categoria**, pesquisa textual e favoritos, além de sequenciador drag-and-drop (`@dnd-kit`) de até 10 cenas.

---

## Comandos do Projeto

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Linter (Oxlint)
npm run lint

# Testes automatizados de integridade e reprodução prolongada (1.200 transições / 8h simuladas)
npm test

# Build de produção
npm run build
```

---

## Atalhos de Teclado e Controle Remoto (No Player)

| Tecla | Ação |
| :--- | :--- |
| `←` / `→` | Cena anterior / Próxima cena |
| `1` – `4` | Alternar entre os 4 *Christmas Worlds* com transição de portal |
| `Espaço` / `Enter` | Pausar / Retomar reprodução |
| `M` | Ativar som ambiente / Silenciar tudo |
| `I` | Abrir / Fechar painel rápido **Christmas Immersive** |
| `F` | Alternar Tela Cheia |
| `Esc` | Fechar painel aberto ou sair do player |

---

## Documentação Adicional

- [Guia de Identidade Visual](docs/VISUAL_IDENTITY_GUIDE.md)
- [Documentação Técnica da Evolução](docs/TECHNICAL_DOCUMENTATION.md)
