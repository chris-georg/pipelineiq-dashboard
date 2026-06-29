import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Sidebar } from './components/layout/Sidebar'
import { OverviewPage } from './pages/OverviewPage'
import { LeadsPage } from './pages/LeadsPage'
import { FunnelPage } from './pages/FunnelPage'
import { SettingsPage } from './pages/SettingsPage'

type Page = 'overview' | 'leads' | 'funnel' | 'settings'

function App() {
  const [activePage, setActivePage] = useState<Page>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-black text-white flex font-sans">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar with menu button */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="text-lg font-black">
            Pipeline<span className="text-cyan-400">IQ</span>
          </div>
          <button onClick={() => setSidebarOpen(true)} className="text-gray-300">
            <Menu size={22} />
          </button>
        </div>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {activePage === 'overview' && <OverviewPage />}
          {activePage === 'leads' && <LeadsPage />}
          {activePage === 'funnel' && <FunnelPage />}
          {activePage === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  )
}

export default App