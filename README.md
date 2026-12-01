# Christmas Atmosphere

Aplicação web desenvolvida em React, TypeScript, Vite e Tailwind CSS para transformar televisores, projetores e monitores em ambientes de decoração natalina animada contínua.

## Funcionalidades do MVP

- **Home & Atmosferas Curadas**: 4 experiências pré-configuradas (*Natal Aconchegante*, *Vila Encantada*, *Magia do Natal* e *Natal Tradicional*) com início imediato em tela cheia.
- **Modo Ambiente & TV Mode**:
  - Reprodução contínua e infinita com seleção aleatória inteligente (sem repetir cenas antes de percorrer as demais).
  - Pré-carregamento exclusivo da próxima cena (sem carregar toda a biblioteca simultaneamente).
  - Transições suaves (`crossfade`, `fade`, `slide` ou `none`).
  - Ocultação automática dos controles após inatividade (tela 100% limpa durante exibição).
  - Navegação por teclado e controle de TV (`←` / `→` para trocar cena, `Espaço` / `Enter` para pausar/retomar, `F` para tela cheia, `M` para áudio, `Esc` para sair).
  - Recuperação automática de falhas e indicador discreto de perda de conexão.
  - Áudio iniciado em mudo por padrão, habilitado após interação explícita do usuário.
- **Biblioteca de Cenas**:
  - **92 cenas cadastradas** em 6 categorias (incluindo cenários 2D responsivos com personagens animados como Papai Noel, Elfos, Pinguins, Bonecos de Neve, Quebra-Nozes, Anjos, Trenó, Trem Natalino e Carrossel), além de suporte a **MP4 (H.264)**, **WebM** e **Lottie JSON**.
  - Pesquisa por nome/descrição/tags, filtro por categoria e favoritos, visualização individual em modal e seleção de até 10 cenas.
- **Criador de Apresentações**:
  - Seleção de até 10 cenas, reordenação por arrastar e soltar (`@dnd-kit`), configuração de duração e transição por slide e reprodução direta no navegador.
  - Arquitetura preparada para futura exportação em **MP4** e **PowerPoint (.pptx)**.
- **Persistência Local**: Preferências, última atmosfera, favoritos, seleção e apresentação salvos via `localStorage`.

---

## Instalação e Execução Local

### Pré-requisitos
- Node.js 20+
- npm 10+

### Passos

```bash
# 1. Acesse o diretório do projeto
cd christmas-atmosphere

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse no navegador: `http://localhost:5173`

### Build de Produção (pronto para Vercel)

```bash
npm run build
npm run preview
```

---

## Estrutura de Pastas

```text
christmas-atmosphere/
├── public/
│   └── media/
│       ├── scenes/
│       │   ├── cozy/          # Natal Aconchegante (.mp4 / .webm)
│       │   ├── villages/      # Vilas de Natal
│       │   ├── santa/         # Papai Noel e Renas (.mp4 / .webm / .json)
│       │   ├── decorations/   # Decorações Natalinas
│       │   ├── winter/        # Paisagens de Inverno
│       │   └── traditional/   # Natal Tradicional e Religioso
│       └── thumbnails/        # Capas .jpg das cenas
├── scripts/
│   └── generate-demo-media.mjs # Script FFmpeg para gerar mídias de demonstração
├── src/
│   ├── components/
│   │   ├── layout/            # Navbar, BrandLogo, AmbientBackdrop
│   │   └── ui/                # Componentes base (Button, Card, Badge, Dialog, etc.)
│   ├── data/
│   │   ├── atmospheres.ts     # 4 atmosferas pré-configuradas
│   │   ├── categories.ts      # 6 categorias natalinas
│   │   └── scenes.ts          # Catálogo inicial com 18 cenas
│   ├── features/
│   │   ├── atmosphere/        # Cards de atmosferas
│   │   ├── library/           # Cards de cena e modal de visualização
│   │   ├── player/            # AmbientPlayer, SceneRenderer (Video + Lottie) e Settings
│   │   └── presentations/     # Itens ordenáveis (drag-and-drop)
│   ├── hooks/                 # useAppState, useFullscreen, useIdleTimer, useNetworkStatus
│   ├── lib/                   # Utilitários Tailwind (cn)
│   ├── pages/                 # HomePage, LibraryPage, PresentationsPage
│   ├── services/              # mediaCatalogService, storageService, presentationExportService
│   ├── types/                 # Contratos TypeScript (scene, atmosphere, presentation, preferences)
│   └── utils/                 # buildNonRepeatingQueue, formatDuration
├── index.html
├── vercel.json
└── vite.config.ts
```

---

## Como Adicionar Novas Animações

1. **Adicione o arquivo de mídia** (`.mp4`, `.webm` ou `.json` Lottie) em `public/media/scenes/<categoria>/`.
2. **Adicione a thumbnail** (`.jpg` ou `.webp` em 16:9) em `public/media/thumbnails/`.
3. **Cadastre a cena** em `src/data/scenes.ts` seguindo a interface `Scene`:
   ```ts
   {
     id: 'cozy-nova-cena',
     name: 'Nome da Cena',
     description: 'Descrição breve da animação.',
     category: 'cozy',
     filePath: '/media/scenes/cozy/cozy-nova-cena.mp4',
     thumbnailPath: '/media/thumbnails/cozy-nova-cena.jpg',
     durationSeconds: 15,
     resolution: '1920x1080',
     format: 'mp4',
     tags: ['tag1', 'tag2'],
   }
   ```
4. *(Opcional)* Vincule o `id` da nova cena às atmosferas desejadas em `src/data/atmospheres.ts`.
