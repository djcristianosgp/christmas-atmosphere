import { Dialog } from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import type { PlaybackPreferences } from '@/types/preferences'
import type { TransitionType } from '@/types/presentation'

interface PlayerSettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  preferences: PlaybackPreferences
  onUpdate: (patch: Partial<PlaybackPreferences>) => void
}

const TRANSITIONS: { value: TransitionType; label: string }[] = [
  { value: 'crossfade', label: 'Crossfade Suave' },
  { value: 'fade', label: 'Fade Escuro' },
  { value: 'slide', label: 'Deslizar' },
  { value: 'none', label: 'Sem Transição' },
]

export function PlayerSettingsDialog({
  open,
  onOpenChange,
  preferences,
  onUpdate,
}: PlayerSettingsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <h2 className="font-display text-2xl font-semibold text-[#F5F2EA]">
        Configurações de Reprodução
      </h2>
      <p className="mt-1 text-sm text-[#F5F2EA]/65">
        Ajuste transições, comportamento para TV e resolução preferencial.
      </p>

      <div className="mt-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#F5F2EA]">Seleção Aleatória Inteligente</p>
            <p className="text-xs text-[#F5F2EA]/60">
              Evita repetir cenas até percorrer toda a lista disponível.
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
            <p className="text-sm font-medium text-[#F5F2EA]">TV Mode</p>
            <p className="text-xs text-[#F5F2EA]/60">
              Oculta menus convencionais e prioriza controle por teclado.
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
    </Dialog>
  )
}
