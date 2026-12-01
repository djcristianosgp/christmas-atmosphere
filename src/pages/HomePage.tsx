import {
  Film,
  Library,
  Maximize2,
  Play,
  Sparkles,
  Tv,
  Volume2,
} from 'lucide-react'
import * as React from 'react'
import { BrandLogo } from '@/components/layout/BrandLogo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AtmosphereCard } from '@/features/atmosphere/AtmosphereCard'
import { LivingChristmasLayer } from '@/features/effects/LivingChristmasLayer'
import { SceneRenderer } from '@/features/player/SceneRenderer'
import { useAppState } from '@/hooks/useAppState'
import { useQualityProfile } from '@/hooks/useDeviceCapabilities'
import { mediaCatalogService } from '@/services/mediaCatalogService'

interface HomePageProps {
  onStartAtmosphere: (atmosphereId: string, withSound?: boolean) => void
  onNavigateLibrary: () => void
  onNavigatePresentations: () => void
}

export function HomePage({
  onStartAtmosphere,
  onNavigateLibrary,
  onNavigatePresentations,
}: HomePageProps) {
  const { state, updatePreferences } = useAppState()
  const quality = useQualityProfile(state.preferences.qualityTier)
  const atmospheres = mediaCatalogService.getAtmospheres()
  const totalScenes = mediaCatalogService.getAllScenes().length

  const defaultAtmosphere =
    mediaCatalogService.getAtmosphereById(state.lastAtmosphereId ?? '') ??
    atmospheres[0]

  const [previewAtmosphereId, setPreviewAtmosphereId] = React.useState<string>(
    defaultAtmosphere.id,
  )

  const activePreviewAtmosphere =
    mediaCatalogService.getAtmosphereById(previewAtmosphereId) ?? defaultAtmosphere

  const activePreviewScene = React.useMemo(() => {
    const firstId = activePreviewAtmosphere.sceneIds[0]
    return (
      (firstId ? mediaCatalogService.getSceneById(firstId) : undefined) ??
      mediaCatalogService.getAllScenes()[0]
    )
  }, [activePreviewAtmosphere])

  // Keyboard shortcuts 1-4 in TV Mode launcher
  React.useEffect(() => {
    if (!state.preferences.tvMode) return
    const onKey = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key)) {
        const chosen = atmospheres[Number(e.key) - 1]
        if (chosen) {
          onStartAtmosphere(chosen.id, false)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state.preferences.tvMode, atmospheres, onStartAtmosphere])

  // Distraction-free 10-foot Smart TV & Projector Launcher
  if (state.preferences.tvMode) {
    return (
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <Button
            variant="outline"
            size="lg"
            onClick={() => updatePreferences({ tvMode: false })}
          >
            <Tv className="h-5 w-5 text-[#D9B66F]" />
            Sair do TV Mode
          </Button>
        </div>

        <section className="my-auto py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9B66F]">
            Christmas Worlds • Use o controle remoto, teclas 1–4 ou clique para abrir a janela
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#F5F2EA] sm:text-5xl">
            Escolha o universo de Natal desta noite
          </h1>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {atmospheres.map((atm) => (
              <AtmosphereCard
                key={atm.id}
                atmosphere={atm}
                isLastUsed={atm.id === defaultAtmosphere?.id}
                onStart={(id) => onStartAtmosphere(id, false)}
              />
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-[#F5F2EA]/60">
          <span>
            No player: ← → trocam cenas • 1–4 trocam universos • M ativa o som • I abre o painel Christmas Immersive.
          </span>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={onNavigateLibrary}>
              Biblioteca ({totalScenes} cenas)
            </Button>
            <Button variant="ghost" onClick={onNavigatePresentations}>
              Apresentações
            </Button>
          </div>
        </footer>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      {/* Cinematic Window Hero */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#D9B66F]/25 bg-gradient-to-br from-[#0F192D]/90 via-[#0B1220]/92 to-[#164B36]/30 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-12 lg:p-14">
        {/* Subtle warm top glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-64 w-96 rounded-full bg-[#D9B66F]/12 blur-[100px]"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Badge className="mb-5 border border-[#D9B66F]/35 bg-[#D9B66F]/12 px-3.5 py-1 text-[#E8CD93]">
              <Sparkles className="h-3.5 w-3.5" />
              Experiência de Decoração Digital • TVs & Projetores
            </Badge>

            <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#F5F2EA] sm:text-5xl lg:text-[3.4rem]">
              Abra uma janela viva para a{' '}
              <span className="italic text-[#D9B66F]">magia do Natal</span>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F2EA]/78 sm:text-lg">
              Quatro universos cinematográficos com atmosfera viva, iluminação quente,
              neve em profundidade e paisagem sonora em camadas — criados para encantar
              ceias, encontros em família e celebrações por horas seguidas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="tv"
                onClick={() => onStartAtmosphere(activePreviewAtmosphere.id, false)}
                className="shadow-xl shadow-[#D9B66F]/20"
              >
                <Maximize2 className="h-5 w-5" />
                Iniciar Christmas Immersive
              </Button>

              <Button
                variant="pine"
                size="lg"
                onClick={() => onStartAtmosphere(activePreviewAtmosphere.id, true)}
                title="Inicia em tela cheia já com som ambiente e música suave desbloqueados"
              >
                <Volume2 className="h-5 w-5 text-[#D9B66F]" />
                Iniciar com Som Ambiente
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#F5F2EA]/60">
              <button
                type="button"
                onClick={onNavigateLibrary}
                className="inline-flex cursor-pointer items-center gap-1.5 transition hover:text-[#D9B66F]"
              >
                <Library className="h-3.5 w-3.5 text-[#D9B66F]" />
                Explorar Biblioteca ({totalScenes} cenas)
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={onNavigatePresentations}
                className="inline-flex cursor-pointer items-center gap-1.5 transition hover:text-[#D9B66F]"
              >
                <Film className="h-3.5 w-3.5 text-[#D9B66F]" />
                Criador de Apresentações
              </button>
            </div>
          </div>

          {/* Live Window Preview Stage */}
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-[#D9B66F]/35 bg-[#070B14] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-video w-full overflow-hidden">
                {activePreviewScene && (
                  <>
                    <SceneRenderer
                      scene={activePreviewScene}
                      isPlaying={true}
                      volume={0}
                      muted={true}
                      quality={quality}
                      enableTimer={false}
                      onEnded={() => {}}
                    />
                    <LivingChristmasLayer
                      scene={activePreviewScene}
                      isPlaying={true}
                      preferences={state.preferences.livingEffects}
                      quality={quality}
                    />
                  </>
                )}
              </div>

              {/* Subtle bottom gradient & live world selector pills */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-black/25 pointer-events-none" />

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#D9B66F]/30 bg-[#0B1220]/75 px-3 py-1 text-[11px] font-medium text-[#E8CD93] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#D9B66F] animate-pulse" />
                Janela Viva • {activePreviewAtmosphere.world?.titleEn ?? activePreviewAtmosphere.name}
              </div>

              <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-3 p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B66F]">
                    {activePreviewAtmosphere.world?.numberLabel ?? 'EM DESTAQUE'}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F2EA]">
                    {activePreviewAtmosphere.name}
                  </h2>
                  <p className="text-xs text-[#F5F2EA]/75">
                    {activePreviewAtmosphere.world?.visualDirection}
                  </p>
                </div>

                <Button
                  size="sm"
                  onClick={() => onStartAtmosphere(activePreviewAtmosphere.id, false)}
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Tela Cheia
                </Button>
              </div>
            </div>

            {/* Subtle selector tabs under the live window */}
            <div className="mt-3 grid grid-cols-4 gap-2">
              {atmospheres.map((atm) => {
                const active = atm.id === activePreviewAtmosphere.id
                return (
                  <button
                    key={atm.id}
                    type="button"
                    onClick={() => setPreviewAtmosphereId(atm.id)}
                    className={`cursor-pointer rounded-xl border px-2.5 py-2 text-left transition ${
                      active
                        ? 'border-[#D9B66F]/70 bg-[#D9B66F]/15 text-[#F5F2EA]'
                        : 'border-white/10 bg-[#0E1729]/60 text-[#F5F2EA]/65 hover:bg-white/10 hover:text-[#F5F2EA]'
                    }`}
                  >
                    <span className="block text-[9px] font-semibold uppercase tracking-widest text-[#D9B66F]">
                      {atm.world?.numberLabel}
                    </span>
                    <span className="block truncate text-xs font-medium">{atm.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Four Christmas Worlds Showcase */}
      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B66F]">
              Christmas Worlds • Quatro Universos Temáticos
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EA] sm:text-4xl">
              Escolha sua Experiência de Natal
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F5F2EA]/65">
            Cada universo combina curadoria visual própria, efeitos contextuais Living Christmas
            e camadas sonoras dedicadas.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {atmospheres.map((atmosphere) => (
            <AtmosphereCard
              key={atmosphere.id}
              atmosphere={atmosphere}
              isLastUsed={atmosphere.id === state.lastAtmosphereId}
              isHighlighted={atmosphere.id === activePreviewAtmosphere.id}
              onHoverWorld={setPreviewAtmosphereId}
              onStart={(id) => onStartAtmosphere(id, false)}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
