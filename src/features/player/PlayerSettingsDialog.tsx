import * as React from 'react'
import { Dialog } from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { LIVING_EFFECT_CATALOG } from '@/features/effects/livingEffectsResolver'
import type { PlaybackPreferences } from '@/types/preferences'
import type { TransitionType } from '@/types/presentation'
import type { LivingEffectType, QualityTier } from '@/types/world'

interface PlayerSettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  preferences: PlaybackPreferences
  onUpdate: (patch: Partial<PlaybackPreferences>) => void
  onToggleEffect: (effect: LivingEffectType, enabled: boolean) => void
}

const TRANSITIONS: { value: TransitionType; label: string }[] = [
  { value: 'crossfade', label: 'Crossfade Cinematográfico' },
  { value: 'fade', label: 'Fade Escuro' },
  { value: 'slide', label: 'Deslizar Suave' },
  { value: 'none', label: 'Sem Transição' },
]

const QUALITY_OPTIONS: { value: QualityTier; label: string }[] = [
  { value: 'auto', label: 'Automática (Adaptar ao Hardware)' },
  { value: 'economico', label: 'Econômico (Baixo Consumo / 30fps)' },
  { value: 'equilibrado', label: 'Equilibrado (Recomendado)' },
  { value: 'cinematografico', label: 'Cinematográfico (Máxima Nitidez)' },
]

export function PlayerSettingsDialog({
  open,
  onOpenChange,
  preferences,
  onUpdate,
  onToggleEffect,
}: PlayerSettingsDialogProps) {
  const [tab, setTab] = React.useState<'playback' | 'effects'>('playback')

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <h2 className="font-display text-2xl font-semibold text-[#F5F2EA]">
        Configurações da Experiência
      </h2>
      <p className="mt-1 text-sm text-[#F5F2EA]/65">
        Personalize reprodução, qualidade gráfica e cada camada do sistema Living Christmas.
      </p>

      <div className="mt-4 flex gap-2 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={() => setTab('playback')}
          className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
            tab === 'playback'
              ? 'bg-[#D9B66F] text-[#101827]'
              : 'bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
          }`}
        >
          Reprodução & Qualidade
        </button>
        <button
          type="button"
          onClick={() => setTab('effects')}
          className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
            tab === 'effects'
              ? 'bg-[#D9B66F] text-[#101827]'
              : 'bg-white/5 text-[#F5F2EA]/75 hover:bg-white/10'
          }`}
        >
          Efeitos Living Christmas ({LIVING_EFFECT_CATALOG.length})
        </button>
      </div>

      {tab === 'playback' ? (
        <div className="mt-5 max-h-[62vh] space-y-5 overflow-y-auto pr-1">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F5F2EA]">Modo Christmas Immersive</p>
              <p className="text-xs text-[#F5F2EA]/60">
                Prioriza a janela natalina em tela cheia com controles discretos para TV e projetor.
              </p>
            </div>
            <Switch
              checked={preferences.immersiveMode}
              onCheckedChange={(immersiveMode) => onUpdate({ immersiveMode })}
              aria-label="Modo Christmas Immersive"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F5F2EA]">Seleção Aleatória Inteligente</p>
              <p className="text-xs text-[#F5F2EA]/60">
                Evita repetir cenas até percorrer toda a coleção do universo.
              </p>
            </div>
            <Switch
              checked={preferences.shuffle}
              onCheckedChange={(shuffle) => onUpdate({ shuffle })}
              aria-label="Seleção Aleatória Inteligente"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F5F2EA]">Launcher TV Mode na Home</p>
              <p className="text-xs text-[#F5F2EA]/60">
                Exibe tela inicial simplificada focada exclusivamente nos quatro universos.
              </p>
            </div>
            <Switch
              checked={preferences.tvMode}
              onCheckedChange={(tvMode) => onUpdate({ tvMode })}
              aria-label="TV Mode"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#F5F2EA]">
              Transição entre Cenas
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {TRANSITIONS.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => onUpdate({ transition: t.value })}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                    preferences.transition === t.value
                      ? 'border-[#D9B66F] bg-[#D9B66F]/15 text-[#D9B66F]'
                      : 'border-white/15 bg-white/5 text-[#F5F2EA]/80 hover:bg-white/10'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quality-select"
                className="block text-sm font-medium text-[#F5F2EA]"
              >
                Nível de Qualidade
              </label>
              <select
                id="quality-select"
                value={preferences.qualityTier}
                onChange={(e) =>
                  onUpdate({ qualityTier: e.target.value as QualityTier })
                }
                className="mt-1.5 h-11 w-full rounded-xl border border-[#D9B66F]/25 bg-[#0d1422] px-3 text-sm text-[#F5F2EA]"
              >
                {QUALITY_OPTIONS.map((q) => (
                  <option key={q.value} value={q.value}>
                    {q.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="crossfade-select"
                className="block text-sm font-medium text-[#F5F2EA]"
              >
                Suavidade do Crossfade
              </label>
              <select
                id="crossfade-select"
                value={preferences.transitionDurationMs}
                onChange={(e) =>
                  onUpdate({ transitionDurationMs: Number(e.target.value) })
                }
                className="mt-1.5 h-11 w-full rounded-xl border border-[#D9B66F]/25 bg-[#0d1422] px-3 text-sm text-[#F5F2EA]"
              >
                <option value={900}>Rápida (0,9s)</option>
                <option value={1600}>Cinematográfica (1,6s)</option>
                <option value={2400}>Contemplativa (2,4s)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="res-select"
                className="block text-sm font-medium text-[#F5F2EA]"
              >
                Resolução Alvo
              </label>
              <select
                id="res-select"
                value={preferences.preferredResolution}
                onChange={(e) =>
                  onUpdate({
                    preferredResolution: e.target.value as PlaybackPreferences['preferredResolution'],
                  })
                }
                className="mt-1.5 h-11 w-full rounded-xl border border-[#D9B66F]/25 bg-[#0d1422] px-3 text-sm text-[#F5F2EA]"
              >
                <option value="auto">Automática (Respeitar Tela)</option>
                <option value="1920x1080">Full HD (1920x1080)</option>
                <option value="3840x2160">4K UHD (3840x2160)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="idle-select"
                className="block text-sm font-medium text-[#F5F2EA]"
              >
                Ocultar Controles Após
              </label>
              <select
                id="idle-select"
                value={preferences.inactivityTimeoutMs}
                onChange={(e) =>
                  onUpdate({ inactivityTimeoutMs: Number(e.target.value) })
                }
                className="mt-1.5 h-11 w-full rounded-xl border border-[#D9B66F]/25 bg-[#0d1422] px-3 text-sm text-[#F5F2EA]"
              >
                <option value={2500}>2,5 segundos</option>
                <option value={4000}>4 segundos</option>
                <option value={6000}>6 segundos</option>
              </select>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 max-h-[62vh] space-y-2.5 overflow-y-auto pr-1">
          <p className="text-xs text-[#F5F2EA]/65">
            Cada efeito ativado aqui é exibido apenas nas cenas cujo contexto visual o suporta
            (ex.: cenas internas nunca recebem neve sobre a sala).
          </p>
          {LIVING_EFFECT_CATALOG.map((effect) => (
            <div
              key={effect.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
            >
              <div>
                <p className="text-sm font-medium text-[#F5F2EA]">{effect.label}</p>
                <p className="text-xs text-[#F5F2EA]/60">{effect.description}</p>
              </div>
              <Switch
                checked={preferences.livingEffects.effects[effect.id]}
                onCheckedChange={(checked) => onToggleEffect(effect.id, checked)}
                aria-label={effect.label}
              />
            </div>
          ))}
        </div>
      )}
    </Dialog>
  )
}
