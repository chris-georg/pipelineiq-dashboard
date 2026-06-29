import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export function SettingsPage() {
  const [businessName, setBusinessName] = useState('Coastal Realty Group')
  const [ownerEmail, setOwnerEmail] = useState('owner@coastalrealty.com')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [telegramAlerts, setTelegramAlerts] = useState(true)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">
          Manage client info and alert preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Client info card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">
            Business info
          </h2>

          <label className="block mb-4">
            <span className="text-xs text-gray-500 mb-1.5 block">
              Business name
            </span>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
          </label>

          <label className="block">
            <span className="text-xs text-gray-500 mb-1.5 block">
              Owner email
            </span>
            <input
              type="email"
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
          </label>
        </div>

        {/* Notification preferences card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">
            Notification preferences
          </h2>

          <button
            onClick={() => setEmailAlerts(!emailAlerts)}
            className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-xl border mb-3 transition-all ${
              emailAlerts
                ? 'border-cyan-400 bg-cyan-400/5'
                : 'border-white/10 hover:border-white/20'
            }`}
          >
            <span className="flex items-center gap-3 text-sm">
              <Mail size={16} className={emailAlerts ? 'text-cyan-400' : 'text-gray-500'} />
              <span className={emailAlerts ? 'text-cyan-400' : 'text-gray-400'}>
                Email alerts for hot leads
              </span>
            </span>
            <ToggleDot active={emailAlerts} />
          </button>

          <button
            onClick={() => setTelegramAlerts(!telegramAlerts)}
            className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-xl border transition-all ${
              telegramAlerts
                ? 'border-cyan-400 bg-cyan-400/5'
                : 'border-white/10 hover:border-white/20'
            }`}
          >
            <span className="flex items-center gap-3 text-sm">
              <Send size={16} className={telegramAlerts ? 'text-cyan-400' : 'text-gray-500'} />
              <span className={telegramAlerts ? 'text-cyan-400' : 'text-gray-400'}>
                Telegram alerts for hot leads
              </span>
            </span>
            <ToggleDot active={telegramAlerts} />
          </button>

          <p className="text-xs text-gray-500 mt-4 border-t border-white/10 pt-4">
            These preferences are local to this demo. Real toggles will
            connect to your n8n workflow once the backend is wired up.
          </p>
        </div>
      </div>
    </div>
  )
}

function ToggleDot({ active }: { active: boolean }) {
  return (
    <div
      className={`w-10 h-5 rounded-full flex items-center px-0.5 transition-colors ${
        active ? 'bg-cyan-400' : 'bg-white/10'
      }`}
    >
      <div
        className={`w-4 h-4 rounded-full bg-white transition-transform ${
          active ? 'translate-x-4.5' : 'translate-x-0'
        }`}
      />
    </div>
  )
}