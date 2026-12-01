import { Check, Heart, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { SceneRenderer } from '@/features/player/SceneRenderer'
import type { Scene } from '@/types/scene'

interface ScenePreviewModalProps {
  scene: Scene | null
  categoryName?: string
  isFavorite: boolean
  isSelected: boolean
  onClose: () => void
  onToggleFavorite: (id: string) => void
  onToggleSelect: (id: string) => void
}

export function ScenePreviewModal({
  scene,
  categoryName,
  isFavorite,
  isSelected,
  onClose,
  onToggleFavorite,
  onToggleSelect,
}: ScenePreviewModalProps) {
  return (
    <Dialog open={Boolean(scene)} onOpenChange={(open) => !open && onClose()}>
      {scene && (
        <div>
          <div className="pr-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
              {categoryName}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EA]">
              {scene.name}
            </h2>
          </div>

          <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
            <SceneRenderer
              scene={scene}
              isPlaying={true}
              volume={0}
              muted={true}
              onEnded={() => {}}
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#F5F2EA]/80">
            {scene.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <Badge variant="muted" className="uppercase">
              {scene.format}
            </Badge>
            <Badge variant="pine">{scene.resolution}</Badge>
            {scene.tags.map((tag) => (
              <Badge key={tag} variant="muted">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <Button
              variant={isFavorite ? 'crimson' : 'outline'}
              onClick={() => onToggleFavorite(scene.id)}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Favorita' : 'Favoritar'}
            </Button>
            <Button
              variant={isSelected ? 'default' : 'pine'}
              onClick={() => onToggleSelect(scene.id)}
            >
              {isSelected ? (
                <>
                  <Check className="h-4 w-4" />
                  Selecionada
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Selecionar Cena
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  )
}
