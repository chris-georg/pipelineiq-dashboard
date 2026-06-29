import { useState } from 'react'
import { Globe, PenLine } from 'lucide-react'
import { SaveButton } from '../ui/SaveButton'
import { saveSettings } from '../../utils/saveSettings'

interface SourceConfig {
  key: 'website' | 'facebook' | 'google' | 'manual'
  label: string
  description: string
  icon: typeof Globe
  status: 'connected' | 'available'
}

const SOURCES: SourceConfig[] = [
  {
    key: 'website',
    label: 'Website form',
    description: 'Direct webhook from your site\'s contact/lead form.',
    icon: Globe,
    status: 'connected',
  },
  {
    key: 'manual',
    label: 'Manual entry',
    description: 'For leads from phone calls, open houses, referrals.',
    icon: PenLine,
    status: 'available',
  },
]

export function LeadSourcesForm() {
  const [enabled, setEnabled] = useState<Record<SourceConfig['key'], boolean>>({
    website: true,
    facebook: false,
    google: false,
    manual: false,
  })

  function toggleSource(key: SourceConfig['key']) {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  async function handleSave() {
    await saveSettings({
      section: 'sources',
      clientId: 'demo-client',
      data: enabled,
    })
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6 max-w-2xl">
      <h2 className="text-sm font-semibold text-gray-300 mb-1">
        Lead sources
      </h2>
      <p className="text-xs text-gray-500 mb-6">
        Choose which channels feed leads into your pipeline.
      </p>

      <div className="flex flex-col gap-3 mb-6">
        {SOURCES.map((source) => {
          const Icon = source.icon
          const isOn = enabled[source.key]
          const isWired = source.status === 'connected'

          return (
            <div
              key={source.key}
              className={`flex items-center justify-between gap-4 px-4 py-3 rounded-xl border transition-all ${
                isOn
                  ? 'border-cyan-400/40 bg-cyan-400/5'
                  : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  size={18}
                  className={isOn ? 'text-cyan-400 shrink-0' : 'text-gray-500 shrink-0'}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${isOn ? 'text-white' : 'text-gray-300'}`}>
                      {source.label}
                    </span>
                    {isWired ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 shrink-0">
                        Connected
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-500 shrink-0">
                        Not connected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {source.description}
                  </p>
                </div>
              </div>

              <button
                onClick={() => toggleSource(source.key)}
                disabled={!isWired && !isOn ? false : false}
                className="shrink-0"
                aria-label={`Toggle ${source.label}`}
              >
                <div
                  className={`w-10 h-5 rounded-full flex items-center px-0.5 transition-colors ${
                    isOn ? 'bg-cyan-400' : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      isOn ? 'translate-x-4.5' : 'translate-x-0'
                    }`}
                  />
                </div>
              </button>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-end border-t border-white/10 pt-4">
        <SaveButton onSave={handleSave} />
      </div>
    </div>
  )
}