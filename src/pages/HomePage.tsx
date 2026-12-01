import { Film, Library, MonitorPlay, Play, Sparkles, Tv } from 'lucide-react'
import { BrandLogo } from '@/components/layout/BrandLogo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AtmosphereCard } from '@/features/atmosphere/AtmosphereCard'
import { SceneThumbnail } from '@/features/player/scenes2d/SceneThumbnail'
import { useAppState } from '@/hooks/useAppState'
import { mediaCatalogService } from '@/services/mediaCatalogService'

interface HomePageProps {
  onStartAtmosphere: (atmosphereId: string) => void
  onNavigateLibrary: () => void
  onNavigatePresentations: () => void
}

export function HomePage({
  onStartAtmosphere,
  onNavigateLibrary,
  onNavigatePresentations,
}: HomePageProps) {
  const { state, updatePreferences } = useAppState()
  const atmospheres = mediaCatalogService.getAtmospheres()
  const totalScenes = mediaCatalogService.getAllScenes().length

  const featuredAtmosphere =
    mediaCatalogService.getAtmosphereById(state.lastAtmosphereId ?? '') ??
    atmospheres[0]

  // TV Mode: simplified distraction-free launcher for TVs and Projectors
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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D9B66F]">
            Selecione uma Atmosfera • Use as setas ou clique para iniciar
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#F5F2EA] sm:text-5xl">
            Qual ambiente natalino deseja exibir hoje?
          </h1>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {atmospheres.map((atm) => (
              <AtmosphereCard
                key={atm.id}
                atmosphere={atm}
                isLastUsed={atm.id === featuredAtmosphere?.id}
                onStart={onStartAtmosphere}
              />
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-[#F5F2EA]/60">
          <span>Dica: Durante a reprodução, use ← → para trocar cenas e Espaço para pausar.</span>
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
    <main className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-[#D9B66F]/25 bg-gradient-to-br from-[#141e30]/95 via-[#101827]/95 to-[#164B36]/40 p-8 shadow-2xl sm:p-12 lg:p-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge className="mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Decoração Natalina Contínua para TVs & Projetores
            </Badge>

            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-[#F5F2EA] sm:text-5xl lg:text-6xl">
              Transforme qualquer tela em uma{' '}
              <span className="text-[#D9B66F]">noite de Natal</span> viva.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F2EA]/75 sm:text-lg">
              Animações 2D contínuas, seleção inteligente sem repetições e transições
              suaves para ceias em família, confraternizações e encontros especiais — sem
              menus ou distrações na tela.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="tv"
                onClick={() => onStartAtmosphere(featuredAtmosphere.id)}
              >
                <Play className="h-5 w-5 fill-current" />
                Iniciar Reprodução
              </Button>

              <Button
                variant="pine"
                size="lg"
                onClick={onNavigateLibrary}
              >
                <Library className="h-5 w-5" />
                Biblioteca ({totalScenes} cenas)
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={onNavigatePresentations}
              >
                <Film className="h-5 w-5" />
                Criador de Apresentações
              </Button>
            </div>
          </div>

          {/* Ambient Mode Highlight Card */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-[#D9B66F]/30 bg-[#0c1322] shadow-2xl">
              <div className="aspect-video w-full overflow-hidden">
                {featuredAtmosphere.sceneIds[0] ? (
                  <SceneThumbnail
                    sceneId={featuredAtmosphere.sceneIds[0]}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={featuredAtmosphere.previewImage}
                    alt={featuredAtmosphere.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9B66F]">
                  <MonitorPlay className="h-4 w-4" />
                  Modo Ambiente em Destaque
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EA]">
                  {featuredAtmosphere.name}
                </h2>
                <p className="mt-1 text-xs text-[#F5F2EA]/75">
                  {featuredAtmosphere.subtitle} • {featuredAtmosphere.sceneIds.length} cenas
                  em loop contínuo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheres Section */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B66F]">
              Experiências Curadas
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EA]">
              Atmosferas Disponíveis
            </h2>
          </div>
          <p className="text-sm text-[#F5F2EA]/65">
            Escolha uma atmosfera e clique em iniciar para entrar em tela cheia.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {atmospheres.map((atmosphere) => (
            <AtmosphereCard
              key={atmosphere.id}
              atmosphere={atmosphere}
              isLastUsed={atmosphere.id === state.lastAtmosphereId}
              onStart={onStartAtmosphere}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
