import { Check, Heart, Plus, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { LivingChristmasLayer } from '@/features/effects/LivingChristmasLayer'
import { LIVING_EFFECT_CATALOG } from '@/features/effects/livingEffectsResolver'
import { SceneRenderer } from '@/features/player/SceneRenderer'
import { useAppState } from '@/hooks/useAppState'
import { useQualityProfile } from '@/hooks/useDeviceCapabilities'
import { mediaCatalogService } from '@/services/mediaCatalogService'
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
  const { state } = useAppState()
  const quality = useQualityProfile(state.preferences.qualityTier)
  const world = scene ? mediaCatalogService.getWorldById(scene.worldId) : undefined
  const supportedLabels = scene
    ? LIVING_EFFECT_CATALOG.filter((m) => scene.supportedEffects?.includes(m.id)).map((m) => m.label)
    : []

  return (
    <Dialog open={Boolean(scene)} onOpenChange={(open) => !open && onClose()}>
      {scene && (
        <div>
          <div className="pr-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
              {world ? `${world.titleEn} • ` : ''}
              {categoryName}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EA]">
              {scene.name}
            </h2>
          </div>

          <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#070B14]">
            <SceneRenderer
              scene={scene}
              isPlaying={true}
              volume={0}
              muted={true}
              quality={quality}
              enableTimer={false}
              onEnded={() => {}}
            />
            <LivingChristmasLayer
              scene={scene}
              isPlaying={true}
              preferences={state.preferences.livingEffects}
              quality={quality}
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#F5F2EA]/80">
            {scene.description}
          </p>

          {supportedLabels.length > 0 && (
            <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#D9B66F]">
                <Sparkles className="h-3 w-3" />
                Efeitos Contextuais Living Christmas Compatíveis
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {supportedLabels.map((label) => (
                  <Badge key={label} variant="muted">
                    {label}
                  </Badge>
                ))}
              </div>
            </div>
          )}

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
