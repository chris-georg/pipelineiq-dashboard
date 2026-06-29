import { LayoutDashboard, List, Filter, Settings } from 'lucide-react'

interface SidebarProps {
  activePage: 'overview' | 'leads' | 'funnel' | 'settings'
  onNavigate: (page: 'overview' | 'leads' | 'funnel' | 'settings') => void
}

const NAV_ITEMS = [
  { key: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
  { key: 'leads' as const, label: 'Leads', icon: List },
  { key: 'funnel' as const, label: 'Funnel', icon: Filter },
  { key: 'settings' as const, label: 'Settings', icon: Settings },
]

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="w-48 shrink-0 bg-zinc-950 border-r border-white/10 flex flex-col p-4">
      <div className="text-xl font-black mb-8 px-2">
        Pipeline<span className="text-cyan-400">IQ</span>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activePage === item.key
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                isActive
                  ? 'bg-cyan-400/10 text-cyan-400'
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-white/10 text-xs text-gray-500 px-2">
        Demo data · 1 client
      </div>
    </aside>
  )
}