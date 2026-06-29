import { scoreBarColorClass } from '../../utils/scoring'

interface ScoreBarProps {
  label: string
  points: number
  max: number
}

export function ScoreBar({ label, points, max }: ScoreBarProps) {
  const pct = max === 0 ? 0 : (points / max) * 100
  const colorClass = scoreBarColorClass(points, max)

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5 text-sm">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-medium">
          {points}
          <span className="text-gray-500">/{max}</span>
        </span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}