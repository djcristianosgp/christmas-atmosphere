import { Film, Home, Library, MonitorPlay, Tv } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type AppRoute = 'home' | 'library' | 'presentations' | 'player'

interface NavbarProps {
  currentRoute: AppRoute
  onNavigate: (route: AppRoute) => void
  tvMode: boolean
  onToggleTvMode: () => void
  onQuickStartAmbient: () => void
}

export function Navbar({
  currentRoute,
  onNavigate,
  tvMode,
  onToggleTvMode,
  onQuickStartAmbient,
}: NavbarProps) {
  if (tvMode) return null

  const navItems: { id: Exclude<AppRoute, 'player'>; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Início', icon: <Home className="h-4 w-4" /> },
    { id: 'library', label: 'Biblioteca', icon: <Library className="h-4 w-4" /> },
    { id: 'presentations', label: 'Apresentações', icon: <Film className="h-4 w-4" /> },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9B66F]/15 bg-[#101827]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer text-left focus-visible:rounded-xl"
        >
          <BrandLogo />
        </button>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => {
            const active = currentRoute === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all',
                  active
                    ? 'bg-[#D9B66F]/15 text-[#D9B66F] ring-1 ring-[#D9B66F]/40'
                    : 'text-[#F5F2EA]/75 hover:bg-white/5 hover:text-[#F5F2EA]',
                )}
              >
                {item.icon}
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleTvMode}
            title="Ativar modo simplificado para TV e Projetores"
            className="hidden sm:inline-flex"
          >
            <Tv className="h-4 w-4 text-[#D9B66F]" />
            TV Mode
          </Button>
          <Button size="sm" onClick={onQuickStartAmbient}>
            <MonitorPlay className="h-4 w-4" />
            Christmas Immersive
          </Button>
        </div>
      </div>

      {/* Mobile nav bar */}
      <div className="flex items-center justify-around border-t border-white/10 px-2 py-2 md:hidden">
        {navItems.map((item) => {
          const active = currentRoute === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium',
                active ? 'bg-[#D9B66F]/15 text-[#D9B66F]' : 'text-[#F5F2EA]/70',
              )}
            >
              {item.icon}
              {item.label}
            </button>
          )
        })}
      </div>
    </header>
  )
}
