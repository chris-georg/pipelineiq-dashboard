import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  icon: ReactNode
  delta?: string
  deltaColor?: string
  accentValue?: boolean
}

export function StatCard({
  label,
  value,
  icon,
  delta,
  deltaColor = 'text-gray-500',
  accentValue = false,
}: StatCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
        {icon}
        {label}
      </div>
      <div
        className={`text-3xl font-black ${accentValue ? 'text-cyan-400' : 'text-white'}`}
      >
        {value}
      </div>
      {delta && <div className={`text-xs mt-2 ${deltaColor}`}>{delta}</div>}
    </div>
  )
}