import { Gem, User } from 'lucide-react'
import { WordmineLogo } from './WordMineLogo'

const NAV = [
  { href: '/dashboard', label: 'Mine' },
  { href: '/vocabulary', label: 'My Mine' },
]

export function SiteHeader({ page, onNavigate }) {

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <button type="button" onClick={() => onNavigate('dashboard')} aria-label="WordMine home">
          <WordmineLogo />
        </button>

        <nav className="flex items-center gap-1">
          {NAV.map((item) => {
            const target = item.href === '/dashboard' ? 'dashboard' : 'vocabulary'
            const active = page === target
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => onNavigate(target)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
              >
                {item.label === 'My Mine' && <Gem className="h-4 w-4" />}
                {item.label}
              </button>
            )
          })}

          <button
            type="button"
            aria-label="Profile"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:text-foreground"
          >
            <User className="h-[18px] w-[18px]" />
          </button>
        </nav>
      </div>
    </header>
  )
}
