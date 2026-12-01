import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SceneThumbnail } from '@/features/player/scenes2d/SceneThumbnail'
import type { PresentationSlide, TransitionType } from '@/types/presentation'
import type { Scene } from '@/types/scene'

interface SortableSceneItemProps {
  slide: PresentationSlide
  index: number
  scene: Scene
  onUpdate: (
    instanceId: string,
    patch: Partial<Pick<PresentationSlide, 'durationSeconds' | 'transition'>>,
  ) => void
  onRemove: (instanceId: string) => void
}

export function SortableSceneItem({
  slide,
  index,
  scene,
  onUpdate,
  onRemove,
}: SortableSceneItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: slide.instanceId })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex flex-col gap-3 rounded-2xl border border-[#D9B66F]/20 bg-[#141e30]/90 p-3.5 sm:flex-row sm:items-center ${
        isDragging ? 'z-20 opacity-85 shadow-2xl ring-2 ring-[#D9B66F]' : ''
      }`}
    >
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          aria-label="Arrastar para reordenar"
          className="cursor-grab rounded-lg p-1.5 text-[#F5F2EA]/50 hover:bg-white/10 hover:text-[#F5F2EA] active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-5 w-5" />
        </button>

        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D9B66F]/15 text-xs font-bold text-[#D9B66F]">
          {index + 1}
        </span>

        {scene.format === 'scene2d' ? (
          <SceneThumbnail
            sceneId={scene.id}
            className="h-12 w-20 shrink-0 rounded-lg object-cover"
          />
        ) : (
          <img
            src={scene.thumbnailPath}
            alt={scene.name}
            className="h-12 w-20 shrink-0 rounded-lg object-cover"
          />
        )}

        <div className="min-w-0">
          <p className="truncate font-medium text-[#F5F2EA]">{scene.name}</p>
          <p className="text-xs uppercase text-[#F5F2EA]/50">
            {scene.format} • {scene.resolution === '3840x2160' ? '4K' : '1080p'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
        <label className="flex items-center gap-1.5 text-xs text-[#F5F2EA]/70">
          Duração
          <select
            value={slide.durationSeconds}
            onChange={(e) =>
              onUpdate(slide.instanceId, { durationSeconds: Number(e.target.value) })
            }
            className="h-9 rounded-lg border border-[#D9B66F]/25 bg-[#0d1422] px-2 text-xs text-[#F5F2EA]"
          >
            <option value={8}>8s</option>
            <option value={12}>12s</option>
            <option value={16}>16s</option>
            <option value={20}>20s</option>
            <option value={30}>30s</option>
            <option value={60}>60s</option>
          </select>
        </label>

        <label className="flex items-center gap-1.5 text-xs text-[#F5F2EA]/70">
          Transição
          <select
            value={slide.transition}
            onChange={(e) =>
              onUpdate(slide.instanceId, {
                transition: e.target.value as TransitionType,
              })
            }
            className="h-9 rounded-lg border border-[#D9B66F]/25 bg-[#0d1422] px-2 text-xs text-[#F5F2EA]"
          >
            <option value="crossfade">Crossfade</option>
            <option value="fade">Fade</option>
            <option value="slide">Deslizar</option>
            <option value="none">Nenhuma</option>
          </select>
        </label>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onRemove(slide.instanceId)}
          aria-label="Remover cena da apresentação"
          className="h-9 w-9 text-[#fca5a5] hover:bg-[#B83232]/20"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
