import type { LeadStatus } from '../../types/lead'

export type FilterValue = 'all' | LeadStatus

interface LeadFilterBarProps {
  activeFilter: FilterValue
  onFilterChange: (filter: FilterValue) => void
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'hot', label: 'Hot' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'not_qualified', label: 'Not qualified' },
]

export function LeadFilterBar({ activeFilter, onFilterChange }: LeadFilterBarProps) {
  return (
    <div className="flex gap-2 mb-4">
      {FILTERS.map((f) => {
        const isActive = activeFilter === f.value
        return (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
              isActive
                ? 'bg-cyan-400/10 border-cyan-400/40 text-cyan-400'
                : 'border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20'
            }`}
          >
            {f.label}
          </button>
        )
      })}
    </div>
  )
}