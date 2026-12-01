import { Play, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SceneThumbnail } from '@/features/player/scenes2d/SceneThumbnail'
import { cn } from '@/lib/utils'
import type { Atmosphere } from '@/types/atmosphere'
import type { WorldPacing } from '@/types/world'

interface AtmosphereCardProps {
  atmosphere: Atmosphere
  isLastUsed?: boolean
  isHighlighted?: boolean
  onHoverWorld?: (atmosphereId: string) => void
  onStart: (atmosphereId: string) => void
}

const PACING_LABELS: Record<WorldPacing, string> = {
  contemplative: 'Ritmo Contemplativo',
  tranquil: 'Ritmo Tranquilo',
  dynamic: 'Ritmo Encantado',
  sacred: 'Vigília Serena',
}

export function AtmosphereCard({
  atmosphere,
  isLastUsed = false,
  isHighlighted = false,
  onHoverWorld,
  onStart,
}: AtmosphereCardProps) {
  const world = atmosphere.world

  return (
    <Card
      onMouseEnter={() => onHoverWorld?.(atmosphere.id)}
      onFocus={() => onHoverWorld?.(atmosphere.id)}
      className={cn(
        'group relative flex flex-col overflow-hidden border-white/10 bg-[#0E1729]/85 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D9B66F]/55 hover:shadow-2xl',
        (isLastUsed || isHighlighted) && 'ring-2 ring-[#D9B66F]/65',
      )}
    >
      {/* Window Preview Frame */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#090F1C]">
        {atmosphere.sceneIds[0] ? (
          <SceneThumbnail
            sceneId={atmosphere.sceneIds[0]}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <img
            src={atmosphere.previewImage}
            alt={atmosphere.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}

        {/* World Atmospheric Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, #0E1729 4%, rgba(14, 23, 41, 0.3) 50%, transparent 100%)`,
          }}
        />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-1.5">
          {world && (
            <span
              className="rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md"
              style={{
                borderColor: `${atmosphere.accentColor}66`,
                backgroundColor: 'rgba(9, 15, 28, 0.72)',
                color: atmosphere.accentColor,
              }}
            >
              {world.numberLabel}
            </span>
          )}
          <Badge variant="muted" className="backdrop-blur-md">
            {atmosphere.sceneIds.length} cenas
          </Badge>
        </div>

        {isLastUsed && (
          <div className="absolute right-3.5 top-3.5">
            <Badge className="backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              Recente
            </Badge>
          </div>
        )}

        {world && (
          <span className="absolute bottom-2.5 left-3.5 text-[11px] font-medium tracking-wide text-[#F5F2EA]/80">
            {PACING_LABELS[world.pacing]}
          </span>
        )}
      </div>

      {/* Editorial World Details */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: atmosphere.accentColor }}
          >
            {world ? world.titleEn : atmosphere.subtitle}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EA]">
            {atmosphere.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#F5F2EA]/72 sm:text-sm">
            {atmosphere.description}
          </p>

          {world && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {world.elements.slice(0, 4).map((el) => (
                <span
                  key={el}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-[#F5F2EA]/70"
                >
                  {el}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5">
          <Button
            size="lg"
            className="w-full justify-center"
            onClick={() => onStart(atmosphere.id)}
          >
            <Play className="h-4 w-4 fill-current" />
            Entrar no Universo
          </Button>
        </div>
      </div>
    </Card>
  )
}
