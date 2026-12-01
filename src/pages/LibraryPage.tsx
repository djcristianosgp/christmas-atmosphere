import { Film, Heart, Play, Search, Sparkles, Trash2 } from 'lucide-react'
import * as React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SceneCard } from '@/features/library/SceneCard'
import { ScenePreviewModal } from '@/features/library/ScenePreviewModal'
import { useAppState } from '@/hooks/useAppState'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import type { Scene, SceneCategoryId } from '@/types/scene'
import type { WorldId } from '@/types/world'

interface LibraryPageProps {
  onPlayScenes: (scenes: Scene[], title: string) => void
  onSendToPresentation: () => void
}

export function LibraryPage({ onPlayScenes, onSendToPresentation }: LibraryPageProps) {
  const {
    state,
    toggleFavorite,
    toggleSelectedScene,
    clearSelectedScenes,
    importSelectedScenesToPresentation,
  } = useAppState()

  const [selectedCategory, setSelectedCategory] = React.useState<SceneCategoryId | 'all'>('all')
  const [selectedWorld, setSelectedWorld] = React.useState<WorldId | 'all'>('all')
  const [searchQuery, setSearchQuery] = React.useState('')
  const [onlyFavorites, setOnlyFavorites] = React.useState(false)
  const [previewScene, setPreviewScene] = React.useState<Scene | null>(null)

  const categories = mediaCatalogService.getCategories()
  const worlds = mediaCatalogService.getWorlds()
  const totalCount = mediaCatalogService.getAllScenes().length

  const categoryNameMap = React.useMemo(
    () => new Map(categories.map((c) => [c.id, c.name])),
    [categories],
  )

  const filteredScenes = React.useMemo(
    () =>
      mediaCatalogService.filterScenes({
        category: selectedCategory,
        worldId: selectedWorld,
        query: searchQuery,
        onlyFavorites,
        favoriteIds: state.favoriteSceneIds,
      }),
    [selectedCategory, selectedWorld, searchQuery, onlyFavorites, state.favoriteSceneIds],
  )

  const selectedScenes = React.useMemo(
    () => mediaCatalogService.getScenesByIds(state.selectedSceneIds),
    [state.selectedSceneIds],
  )

  const handleCreatePresentationFromSelection = () => {
    importSelectedScenesToPresentation('crossfade')
    onSendToPresentation()
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B66F]">
            Catálogo Cinematográfico
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EA] sm:text-4xl">
            Biblioteca de Cenas
          </h1>
          <p className="mt-1.5 text-sm text-[#F5F2EA]/70">
            {totalCount} cenas integradas aos 4 Christmas Worlds •{' '}
            {filteredScenes.length} exibidas
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Badge variant={state.selectedSceneIds.length >= 10 ? 'crimson' : 'default'}>
            {state.selectedSceneIds.length}/10 selecionadas
          </Badge>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#D9B66F]/15 bg-[#0F192C]/80 p-4 backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5F2EA]/45" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar cenas por nome, tema ou tag..."
              className="pl-10"
              aria-label="Pesquisar cenas"
            />
          </div>

          <Button
            variant={onlyFavorites ? 'crimson' : 'outline'}
            onClick={() => setOnlyFavorites((v) => !v)}
          >
            <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-current' : ''}`} />
            Favoritas ({state.favoriteSceneIds.length})
          </Button>
        </div>

        {/* Filter by Christmas World */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#D9B66F]">
            <Sparkles className="h-3 w-3" />
            Universos:
          </span>
          <button
            type="button"
            onClick={() => setSelectedWorld('all')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedWorld === 'all'
                ? 'bg-[#D9B66F] text-[#101827]'
                : 'bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
            }`}
          >
            Todos
          </button>
          {worlds.map((world) => (
            <button
              key={world.id}
              type="button"
              onClick={() => setSelectedWorld(world.id)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                selectedWorld === world.id
                  ? 'bg-[#D9B66F] text-[#101827]'
                  : 'bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
              }`}
            >
              {world.name}
            </button>
          ))}
        </div>

        {/* Filter by Category */}
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              selectedCategory === 'all'
                ? 'bg-[#164B36] text-[#F5F2EA] ring-1 ring-[#D9B66F]/40'
                : 'bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
            }`}
          >
            Todas Categorias ({totalCount})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-[#164B36] text-[#F5F2EA] ring-1 ring-[#D9B66F]/40'
                  : 'bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Scenes Action Bar */}
      {selectedScenes.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D9B66F]/40 bg-[#164B36]/35 px-5 py-3.5 backdrop-blur-md">
          <p className="text-sm font-medium text-[#F5F2EA]">
            <span className="font-semibold text-[#D9B66F]">
              {selectedScenes.length} cena{selectedScenes.length > 1 ? 's' : ''}
            </span>{' '}
            selecionada{selectedScenes.length > 1 ? 's' : ''} para sua sequência personalizada.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="ghost" size="sm" onClick={clearSelectedScenes}>
              <Trash2 className="h-4 w-4" />
              Limpar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPlayScenes(selectedScenes, 'Seleção Personalizada')}
            >
              <Play className="h-4 w-4" />
              Reproduzir Agora
            </Button>
            <Button size="sm" onClick={handleCreatePresentationFromSelection}>
              <Film className="h-4 w-4" />
              Montar Apresentação
            </Button>
          </div>
        </div>
      )}

      {/* Scene Grid */}
      {filteredScenes.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#141e30]/60 p-12 text-center">
          <p className="font-display text-2xl text-[#F5F2EA]">
            Nenhuma cena encontrada
          </p>
          <p className="mt-2 text-sm text-[#F5F2EA]/65">
            Tente ajustar a pesquisa ou limpar os filtros selecionados.
          </p>
          <Button
            variant="outline"
            className="mt-5"
            onClick={() => {
              setSelectedCategory('all')
              setSelectedWorld('all')
              setSearchQuery('')
              setOnlyFavorites(false)
            }}
          >
            Limpar Filtros
          </Button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredScenes.map((scene) => (
            <SceneCard
              key={scene.id}
              scene={scene}
              categoryName={categoryNameMap.get(scene.category) ?? scene.category}
              isFavorite={state.favoriteSceneIds.includes(scene.id)}
              isSelected={state.selectedSceneIds.includes(scene.id)}
              selectionDisabled={state.selectedSceneIds.length >= 10}
              onToggleFavorite={toggleFavorite}
              onToggleSelect={toggleSelectedScene}
              onPreview={setPreviewScene}
            />
          ))}
        </div>
      )}

      <ScenePreviewModal
        scene={previewScene}
        categoryName={previewScene ? categoryNameMap.get(previewScene.category) : undefined}
        isFavorite={previewScene ? state.favoriteSceneIds.includes(previewScene.id) : false}
        isSelected={previewScene ? state.selectedSceneIds.includes(previewScene.id) : false}
        onClose={() => setPreviewScene(null)}
        onToggleFavorite={toggleFavorite}
        onToggleSelect={toggleSelectedScene}
      />
    </main>
  )
}
