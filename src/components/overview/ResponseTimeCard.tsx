import { TrendingDown } from 'lucide-react'

interface ResponseTimeCardProps {
  seconds: number
  deltaPct: number
}

export function ResponseTimeCard({ seconds, deltaPct }: ResponseTimeCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h2 className="text-sm font-semibold text-gray-300 mb-4">
        Avg response time
      </h2>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-4xl font-black text-cyan-400">{seconds}</span>
        <span className="text-sm text-gray-400">seconds</span>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-green-400 mb-4">
        <TrendingDown size={14} />
        {deltaPct}% faster than last month
      </div>

      <div className="text-xs text-gray-500 border-t border-white/10 pt-3 leading-relaxed">
        78% of buyers go with the agent who responds first. PipelineIQ
        responds in under a minute, every time.
      </div>
    </div>
  )
}