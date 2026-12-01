import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Download, Film, Play, Plus, Sparkles } from 'lucide-react'
import * as React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { AmbientPlayItem } from '@/features/player/AmbientPlayer'
import { SceneThumbnail } from '@/features/player/scenes2d/SceneThumbnail'
import { SortableSceneItem } from '@/features/presentations/SortableSceneItem'
import { useAppState } from '@/hooks/useAppState'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import { presentationExportService } from '@/services/presentationExportService'
import { formatDuration } from '@/utils/formatDuration'

interface PresentationsPageProps {
  onPlayPresentation: (items: AmbientPlayItem[], title: string, loop: boolean) => void
}

export function PresentationsPage({ onPlayPresentation }: PresentationsPageProps) {
  const {
    state,
    presentation,
    addSlideToPresentation,
    removeSlideFromPresentation,
    reorderSlides,
    updateSlideConfig,
    updatePresentationMeta,
    importSelectedScenesToPresentation,
  } = useAppState()

  const [exportNotice, setExportNotice] = React.useState<string | null>(null)
  const allScenes = mediaCatalogService.getAllScenes()
  const sceneMap = React.useMemo(
    () => new Map(allScenes.map((s) => [s.id, s])),
    [allScenes],
  )

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = presentation.slides.findIndex((s) => s.instanceId === active.id)
    const newIndex = presentation.slides.findIndex((s) => s.instanceId === over.id)
    if (oldIndex < 0 || newIndex < 0) return
    reorderSlides(arrayMove(presentation.slides, oldIndex, newIndex))
  }

  const totalDuration = presentation.slides.reduce(
    (acc, s) => acc + s.durationSeconds,
    0,
  )

  const exportCapabilities = presentationExportService.getCapabilities()

  const handlePlay = () => {
    const playItems: AmbientPlayItem[] = []
    for (const slide of presentation.slides) {
      const scene = sceneMap.get(slide.sceneId)
      if (!scene) continue
      playItems.push({
        scene,
        durationOverrideSeconds: slide.durationSeconds,
        transitionOverride: slide.transition,
      })
    }

    if (playItems.length === 0) return
    onPlayPresentation(playItems, presentation.name || 'Apresentação de Natal', presentation.loop)
  }

  const handleFutureExport = async (format: 'mp4' | 'pptx') => {
    const res = await presentationExportService.requestExport({
      presentation,
      format,
      resolution: '1920x1080',
    })
    setExportNotice(res.message)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B66F]">
            Sequenciador Personalizado
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EA] sm:text-4xl">
            Criador de Apresentações
          </h1>
          <p className="mt-1.5 text-sm text-[#F5F2EA]/70">
            Monte uma sequência com até 10 cenas, configure duração e transições e reproduza em tela cheia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {state.selectedSceneIds.length > 0 && (
            <Button
              variant="outline"
              onClick={() => importSelectedScenesToPresentation('crossfade')}
            >
              <Sparkles className="h-4 w-4 text-[#D9B66F]" />
              Importar Seleção ({state.selectedSceneIds.length})
            </Button>
          )}
          <Button
            size="lg"
            disabled={presentation.slides.length === 0}
            onClick={handlePlay}
          >
            <Play className="h-4 w-4 fill-current" />
            Reproduzir Apresentação
          </Button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Sequence Builder */}
        <section className="space-y-4 lg:col-span-7">
          <Card className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <label
                  htmlFor="pres-name"
                  className="text-xs font-semibold uppercase tracking-wider text-[#D9B66F]"
                >
                  Nome da Apresentação
                </label>
                <Input
                  id="pres-name"
                  value={presentation.name}
                  onChange={(e) => updatePresentationMeta({ name: e.target.value })}
                  className="mt-1.5"
                />
              </div>

              <div className="flex items-center gap-4 pt-2 sm:pt-5">
                <div className="flex items-center gap-2">
                  <Switch
                    id="pres-loop"
                    checked={presentation.loop}
                    onCheckedChange={(loop) => updatePresentationMeta({ loop })}
                  />
                  <label htmlFor="pres-loop" className="text-sm text-[#F5F2EA]/80">
                    Repetir em loop
                  </label>
                </div>
                <Badge>
                  {presentation.slides.length}/10 • {formatDuration(totalDuration)}
                </Badge>
              </div>
            </div>
          </Card>

          {presentation.slides.length === 0 ? (
            <Card className="p-10 text-center">
              <Film className="mx-auto h-10 w-10 text-[#D9B66F]/60" />
              <h2 className="mt-3 font-display text-xl font-semibold text-[#F5F2EA]">
                Sua sequência está vazia
              </h2>
              <p className="mt-1.5 text-sm text-[#F5F2EA]/65">
                Adicione até 10 cenas a partir do painel ao lado para organizar a ordem por arrastar e soltar.
              </p>
            </Card>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={presentation.slides.map((s) => s.instanceId)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {presentation.slides.map((slide, index) => {
                    const scene = sceneMap.get(slide.sceneId)
                    if (!scene) return null
                    return (
                      <SortableSceneItem
                        key={slide.instanceId}
                        slide={slide}
                        index={index}
                        scene={scene}
                        onUpdate={updateSlideConfig}
                        onRemove={removeSlideFromPresentation}
                      />
                    )
                  })}
                </div>
              </SortableContext>
            </DndContext>
          )}

          {/* Future Export Architecture Placeholder */}
          <Card className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#F5F2EA]">
                  Exportação (Arquitetura Preparada)
                </p>
                <p className="text-xs text-[#F5F2EA]/60">
                  No MVP local a reprodução ocorre diretamente no navegador. Exportação em MP4 e PowerPoint prevista para v2.0.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {exportCapabilities.map((cap) => (
                  <Button
                    key={cap.format}
                    variant="outline"
                    size="sm"
                    onClick={() => handleFutureExport(cap.format)}
                  >
                    <Download className="h-3.5 w-3.5" />
                    {cap.label}
                  </Button>
                ))}
              </div>
            </div>
            {exportNotice && (
              <p className="mt-3 rounded-lg bg-[#D9B66F]/10 px-3 py-2 text-xs text-[#D9B66F]">
                {exportNotice}
              </p>
            )}
          </Card>
        </section>

        {/* Right: Quick Scene Picker */}
        <aside className="lg:col-span-5">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#F5F2EA]">
                Adicionar Cenas ({allScenes.length})
              </h2>
              <Badge variant="muted">Máx. 10</Badge>
            </div>
            <p className="mt-1 text-xs text-[#F5F2EA]/60">
              Clique em + para incluir cenas na sequência da apresentação.
            </p>

            <div className="mt-4 max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
              {allScenes.map((scene) => (
                <div
                  key={scene.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0d1422]/70 p-2.5 transition hover:border-[#D9B66F]/35"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {scene.format === 'scene2d' ? (
                      <SceneThumbnail
                        sceneId={scene.id}
                        className="h-11 w-18 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <img
                        src={scene.thumbnailPath}
                        alt={scene.name}
                        loading="lazy"
                        className="h-11 w-18 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#F5F2EA]">
                        {scene.name}
                      </p>
                      <p className="text-[11px] uppercase text-[#F5F2EA]/50">
                        {scene.format} • {scene.resolution === '3840x2160' ? '4K' : '1080p'}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="pine"
                    disabled={presentation.slides.length >= 10}
                    onClick={() => addSlideToPresentation(scene.id)}
                    aria-label={`Adicionar ${scene.name}`}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </main>
  )
}
