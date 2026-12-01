import { Check, Eye, Heart, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SceneThumbnail } from '@/features/player/scenes2d/SceneThumbnail'
import { cn } from '@/lib/utils'
import type { Scene } from '@/types/scene'
import { formatDuration } from '@/utils/formatDuration'

interface SceneCardProps {
  scene: Scene
  categoryName: string
  isFavorite: boolean
  isSelected: boolean
  selectionDisabled?: boolean
  onToggleFavorite: (id: string) => void
  onToggleSelect: (id: string) => void
  onPreview: (scene: Scene) => void
}

export function SceneCard({
  scene,
  categoryName,
  isFavorite,
  isSelected,
  selectionDisabled = false,
  onToggleFavorite,
  onToggleSelect,
  onPreview,
}: SceneCardProps) {
  return (
    <Card
      className={cn(
        'group flex flex-col overflow-hidden transition-all duration-200 hover:border-[#D9B66F]/45',
        isSelected && 'ring-2 ring-[#D9B66F]',
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#0c121e]">
        {scene.format === 'scene2d' ? (
          <SceneThumbnail
            sceneId={scene.id}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={scene.thumbnailPath}
            alt={scene.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-black/40" />

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <Badge variant="muted" className="uppercase backdrop-blur-md">
            {scene.format}
          </Badge>
          <Badge variant="pine" className="backdrop-blur-md">
            {scene.resolution === '3840x2160' ? '4K' : '1080p'}
          </Badge>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(scene.id)}
          aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar cena'}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition',
            isFavorite
              ? 'bg-[#B83232] text-[#F5F2EA]'
              : 'bg-black/45 text-[#F5F2EA]/80 hover:bg-black/70',
          )}
        >
          <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
        </button>

        <span className="absolute bottom-2.5 right-3 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-[#F5F2EA]">
          {formatDuration(scene.durationSeconds)}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9B66F]">
            {categoryName}
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F2EA]">
            {scene.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#F5F2EA]/70">
            {scene.description}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onPreview(scene)}
          >
            <Eye className="h-3.5 w-3.5" />
            Visualizar
          </Button>
          <Button
            variant={isSelected ? 'default' : 'pine'}
            size="sm"
            className="flex-1"
            disabled={!isSelected && selectionDisabled}
            onClick={() => onToggleSelect(scene.id)}
          >
            {isSelected ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Selecionada
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Selecionar
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  )
}
