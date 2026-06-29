import { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { OverviewPage } from './pages/OverviewPage'
import { LeadsPage } from './pages/LeadsPage'
import { FunnelPage } from './pages/FunnelPage'
import { SettingsPage } from './pages/SettingsPage'

type Page = 'overview' | 'leads' | 'funnel' | 'settings'

function App() {
  const [activePage, setActivePage] = useState<Page>('overview')

  return (
    <div className="min-h-screen bg-black text-white flex font-sans">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {activePage === 'overview' && <OverviewPage />}
        {activePage === 'leads' && <LeadsPage />}
        {activePage === 'funnel' && <FunnelPage />}
        {activePage === 'settings' && <SettingsPage />}
      </main>
    </div>
  )
}

export default App