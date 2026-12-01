import {
  Bell,
  Compass,
  Flame,
  Gauge,
  Home,
  Music,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { LIVING_EFFECT_CATALOG } from '@/features/effects/livingEffectsResolver'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import type {
  LivingEffectsPreferences,
  PlaybackPreferences,
  SoundscapePreferences,
} from '@/types/preferences'
import type { TransitionType } from '@/types/presentation'
import type { Scene } from '@/types/scene'
import type {
  ExperienceSpeed,
  QualityTier,
  SoundLayerId,
  WorldId,
} from '@/types/world'

interface ChristmasImmersiveQuickPanelProps {
  open: boolean
  onClose: () => void
  onOpenFullSettings: () => void
  currentScene: Scene
  activeWorldId?: WorldId
  onSelectWorld?: (worldId: WorldId) => void
  preferences: PlaybackPreferences
  onUpdatePreferences: (patch: Partial<PlaybackPreferences>) => void
  onUpdateLivingEffects: (patch: Partial<Omit<LivingEffectsPreferences, 'effects'>>) => void
  onUpdateSoundscape: (patch: Partial<Omit<SoundscapePreferences, 'layerVolumes'>>) => void
  onUpdateSoundLayer: (layer: SoundLayerId, volume: number) => void
  onUnlockAudio: () => void
}

const SOUND_LAYERS: { id: Exclude<SoundLayerId, 'music'>; label: string; icon: React.ReactNode }[] =
  [
    { id: 'fireplace', label: 'Lareira', icon: <Flame className="h-3.5 w-3.5 text-[#E59A46]" /> },
    { id: 'wind', label: 'Vento Suave', icon: <Wind className="h-3.5 w-3.5 text-[#93C5FD]" /> },
    { id: 'bells', label: 'Sinos Distantes', icon: <Bell className="h-3.5 w-3.5 text-[#D9B66F]" /> },
    { id: 'village', label: 'Vilarejo', icon: <Home className="h-3.5 w-3.5 text-[#FBBF24]" /> },
  ]

const SPEEDS: { value: ExperienceSpeed; label: string }[] = [
  { value: 'slow', label: 'Contemplativa' },
  { value: 'balanced', label: 'Equilibrada' },
  { value: 'dynamic', label: 'Dinâmica' },
]

const QUALITIES: { value: QualityTier; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'economico', label: 'Econômico' },
  { value: 'equilibrado', label: 'Equilibrado' },
  { value: 'cinematografico', label: 'Cinema' },
]

const DURATIONS: { value: number; label: string }[] = [
  { value: 0, label: 'Auto' },
  { value: 15, label: '15s' },
  { value: 25, label: '25s' },
  { value: 40, label: '40s' },
  { value: 60, label: '60s' },
]

const TRANSITIONS: { value: TransitionType; label: string }[] = [
  { value: 'crossfade', label: 'Crossfade' },
  { value: 'fade', label: 'Fade' },
  { value: 'slide', label: 'Deslizar' },
  { value: 'none', label: 'Direta' },
]

export function ChristmasImmersiveQuickPanel({
  open,
  onClose,
  onOpenFullSettings,
  currentScene,
  activeWorldId,
  onSelectWorld,
  preferences,
  onUpdatePreferences,
  onUpdateLivingEffects,
  onUpdateSoundscape,
  onUpdateSoundLayer,
  onUnlockAudio,
}: ChristmasImmersiveQuickPanelProps) {
  if (!open) return null

  const worlds = mediaCatalogService.getWorlds()
  const supportedNames = LIVING_EFFECT_CATALOG.filter((meta) =>
    currentScene.supportedEffects?.includes(meta.id),
  )

  const handleUnmuteAndChange = (fn: () => void) => {
    onUnlockAudio()
    if (preferences.muted) {
      onUpdatePreferences({ muted: false })
    }
    fn()
  }

  return (
    <aside
      aria-label="Configurações rápidas Christmas Immersive"
      onClick={(e) => e.stopPropagation()}
      className="pointer-events-auto absolute bottom-24 right-4 top-20 z-40 flex w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border border-[#D9B66F]/30 bg-[#0B1220]/90 text-[#F5F2EA] shadow-2xl backdrop-blur-2xl sm:right-8"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9B66F]">
            Christmas Immersive
          </p>
          <h3 className="font-display text-xl font-semibold text-[#F5F2EA]">
            Controle Sensorial Rápido
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar painel rápido"
          className="cursor-pointer rounded-xl p-2 text-[#F5F2EA]/70 transition hover:bg-white/10 hover:text-[#F5F2EA]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
        {/* 1. Quick World Switcher */}
        {onSelectWorld && (
          <section>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
              <Compass className="h-3.5 w-3.5" />
              Universos de Natal (Teclas 1–4)
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {worlds.map((w, idx) => {
                const isCurrent = (activeWorldId ?? currentScene.worldId) === w.id
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onSelectWorld(w.id)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-left transition ${
                      isCurrent
                        ? 'border-[#D9B66F] bg-[#D9B66F]/18 text-[#F5F2EA]'
                        : 'border-white/10 bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
                    }`}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#D9B66F]">
                      {idx + 1}. {w.titleEn.replace('The ', '')}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-medium">{w.name}</span>
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {/* 2. Living Christmas Intensities */}
        <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
              <Sparkles className="h-3.5 w-3.5" />
              Living Christmas
            </span>
            <Switch
              checked={preferences.livingEffects.enabled}
              onCheckedChange={(enabled) => onUpdateLivingEffects({ enabled })}
              aria-label="Ativar efeitos Living Christmas"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-[#F5F2EA]/80">
              <span className="flex items-center gap-1.5">
                <Snowflake className="h-3.5 w-3.5 text-[#93C5FD]" />
                Intensidade da Neve
              </span>
              <span>{Math.round(preferences.livingEffects.snowIntensity * 100)}%</span>
            </div>
            <Slider
              value={preferences.livingEffects.snowIntensity}
              onChange={(snowIntensity) => onUpdateLivingEffects({ snowIntensity })}
              aria-label="Intensidade da Neve"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-[#F5F2EA]/80">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
                Intensidade dos Efeitos Mágicos
              </span>
              <span>{Math.round(preferences.livingEffects.magicIntensity * 100)}%</span>
            </div>
            <Slider
              value={preferences.livingEffects.magicIntensity}
              onChange={(magicIntensity) => onUpdateLivingEffects({ magicIntensity })}
              aria-label="Intensidade dos Efeitos Mágicos"
            />
          </div>

          <div className="pt-1">
            <p className="text-[11px] text-[#F5F2EA]/55">
              Efeitos contextuais compatíveis nesta cena:
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {supportedNames.slice(0, 6).map((ef) => (
                <Badge key={ef.id} variant="muted" className="text-[10px]">
                  {ef.label}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Layered Ambient Sound & Optional Music */}
        <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
              {preferences.muted ? (
                <VolumeX className="h-3.5 w-3.5 text-[#F5F2EA]/60" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#D9B66F]" />
              )}
              Som & Ambiência
            </span>
            <Button
              size="sm"
              variant={preferences.muted ? 'default' : 'outline'}
              onClick={() => {
                onUnlockAudio()
                onUpdatePreferences({ muted: !preferences.muted })
              }}
            >
              {preferences.muted ? 'Ativar Som' : 'Silenciar Tudo'}
            </Button>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
            <span className="flex items-center gap-2 text-xs font-medium text-[#F5F2EA]">
              <Music className="h-3.5 w-3.5 text-[#D9B66F]" />
              Música Instrumental Natalina
            </span>
            <Switch
              checked={preferences.soundscape.musicEnabled}
              onCheckedChange={(musicEnabled) =>
                handleUnmuteAndChange(() => onUpdateSoundscape({ musicEnabled }))
              }
              aria-label="Música Instrumental Natalina"
            />
          </div>

          {preferences.soundscape.musicEnabled && (
            <div>
              <div className="mb-1 flex justify-between text-[11px] text-[#F5F2EA]/70">
                <span>Volume da Música</span>
                <span>{Math.round(preferences.soundscape.layerVolumes.music * 100)}%</span>
              </div>
              <Slider
                value={preferences.soundscape.layerVolumes.music}
                onChange={(v) => handleUnmuteAndChange(() => onUpdateSoundLayer('music', v))}
                aria-label="Volume da Música"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            {SOUND_LAYERS.map((layer) => (
              <div key={layer.id}>
                <div className="mb-1 flex items-center justify-between text-[11px] text-[#F5F2EA]/80">
                  <span className="flex items-center gap-1">
                    {layer.icon}
                    {layer.label}
                  </span>
                  <span>{Math.round(preferences.soundscape.layerVolumes[layer.id] * 100)}%</span>
                </div>
                <Slider
                  value={preferences.soundscape.layerVolumes[layer.id]}
                  onChange={(v) => handleUnmuteAndChange(() => onUpdateSoundLayer(layer.id, v))}
                  aria-label={`Volume ${layer.label}`}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 4. Pacing, Duration, Transitions & Hardware Quality */}
        <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
            <Gauge className="h-3.5 w-3.5" />
            Ritmo, Transições & Desempenho
          </div>

          <div>
            <p className="mb-1.5 text-xs text-[#F5F2EA]/75">Velocidade da Experiência</p>
            <div className="grid grid-cols-3 gap-1.5">
              {SPEEDS.map((sp) => (
                <button
                  key={sp.value}
                  type="button"
                  onClick={() => onUpdatePreferences({ experienceSpeed: sp.value })}
                  className={`cursor-pointer rounded-lg border px-2 py-1.5 text-xs transition ${
                    preferences.experienceSpeed === sp.value
                      ? 'border-[#D9B66F] bg-[#D9B66F]/20 text-[#D9B66F]'
                      : 'border-white/10 bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs text-[#F5F2EA]/75">Duração das Cenas</p>
            <div className="grid grid-cols-5 gap-1.5">
              {DURATIONS.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => onUpdatePreferences({ sceneDurationSeconds: d.value })}
                  className={`cursor-pointer rounded-lg border px-2 py-1.5 text-xs transition ${
                    preferences.sceneDurationSeconds === d.value
                      ? 'border-[#D9B66F] bg-[#D9B66F]/20 text-[#D9B66F]'
                      : 'border-white/10 bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs text-[#F5F2EA]/75">Transição</p>
            <div className="grid grid-cols-4 gap-1.5">
              {TRANSITIONS.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => onUpdatePreferences({ transition: t.value })}
                  className={`cursor-pointer rounded-lg border px-2 py-1.5 text-xs transition ${
                    preferences.transition === t.value
                      ? 'border-[#D9B66F] bg-[#D9B66F]/20 text-[#D9B66F]'
                      : 'border-white/10 bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs text-[#F5F2EA]/75">Qualidade Visual</p>
            <div className="grid grid-cols-4 gap-1.5">
              {QUALITIES.map((q) => (
                <button
                  key={q.value}
                  type="button"
                  onClick={() => onUpdatePreferences({ qualityTier: q.value })}
                  className={`cursor-pointer rounded-lg border px-2 py-1.5 text-xs transition ${
                    preferences.qualityTier === q.value
                      ? 'border-[#D9B66F] bg-[#D9B66F]/20 text-[#D9B66F]'
                      : 'border-white/10 bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="border-t border-white/10 px-5 py-3">
        <Button variant="outline" size="sm" className="w-full" onClick={onOpenFullSettings}>
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#D9B66F]" />
          Ajustar Todos os Efeitos Individualmente
        </Button>
      </div>
    </aside>
  )
}
