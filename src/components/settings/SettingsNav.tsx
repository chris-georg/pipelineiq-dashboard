import { Sliders, Globe, Bell, Building2 } from 'lucide-react'

export type SettingsSection = 'qualification' | 'sources' | 'notifications' | 'workspace'

interface SettingsNavProps {
  activeSection: SettingsSection
  onSectionChange: (section: SettingsSection) => void
}

const SECTIONS: { key: SettingsSection; label: string; icon: typeof Sliders }[] = [
  { key: 'qualification', label: 'Qualification Rules', icon: Sliders },
  { key: 'sources', label: 'Lead Sources', icon: Globe },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'workspace', label: 'Workspace', icon: Building2 },
]

export function SettingsNav({ activeSection, onSectionChange }: SettingsNavProps) {
  return (
    <div className="flex gap-2 mb-6 border-b border-white/10 pb-px overflow-x-auto">
      {SECTIONS.map((s) => {
        const Icon = s.icon
        const isActive = activeSection === s.key
        return (
          <button
            key={s.key}
            onClick={() => onSectionChange(s.key)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap border-b-2 transition-colors ${
              isActive
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Icon size={15} />
            {s.label}
          </button>
        )
      })}
    </div>
  )
}