import { Play, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SceneThumbnail } from '@/features/player/scenes2d/SceneThumbnail'
import { cn } from '@/lib/utils'
import type { Atmosphere } from '@/types/atmosphere'

interface AtmosphereCardProps {
  atmosphere: Atmosphere
  isLastUsed?: boolean
  onStart: (atmosphereId: string) => void
}

export function AtmosphereCard({ atmosphere, isLastUsed = false, onStart }: AtmosphereCardProps) {
  return (
    <Card
      className={cn(
        'group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B66F]/45',
        isLastUsed && 'ring-2 ring-[#D9B66F]/60',
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#0c121e]">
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/35 to-transparent" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <Badge variant="muted" className="backdrop-blur-md">
            {atmosphere.sceneIds.length} cenas
          </Badge>
          {isLastUsed && (
            <Badge className="backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              Recente
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
            {atmosphere.subtitle}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EA]">
            {atmosphere.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#F5F2EA]/70">
            {atmosphere.description}
          </p>
        </div>

        <div className="mt-5">
          <Button
            size="lg"
            className="w-full justify-center"
            onClick={() => onStart(atmosphere.id)}
          >
            <Play className="h-4 w-4 fill-current" />
            Iniciar Atmosfera
          </Button>
        </div>
      </div>
    </Card>
  )
}
