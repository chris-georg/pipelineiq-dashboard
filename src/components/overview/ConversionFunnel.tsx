import type { FunnelStep } from '../../types/lead'

interface ConversionFunnelProps {
  steps: FunnelStep[]
}

export function ConversionFunnel({ steps }: ConversionFunnelProps) {
  const max = steps[0]?.value || 1

  const barColors = ['bg-gray-500', 'bg-amber-400', 'bg-cyan-400', 'bg-green-400']

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h2 className="text-sm font-semibold text-gray-300 mb-4">
        Conversion funnel
      </h2>
      <div className="flex flex-col gap-3">
        {steps.map((step, i) => {
          const pct = Math.round((step.value / max) * 100)
          return (
            <div key={step.label} className="flex items-center gap-3">
              <div className="w-20 text-xs text-gray-400 shrink-0">
                {step.label}
              </div>
              <div className="flex-1 h-7 bg-white/5 rounded-lg overflow-hidden relative">
                <div
                  className={`h-full rounded-lg flex items-center pl-2.5 text-xs font-semibold transition-all duration-700 ${barColors[i % barColors.length]} bg-opacity-20`}
                  style={{ width: `${pct}%` }}
                >
                  <span className="text-white">{step.value}</span>
                </div>
              </div>
              <div className="w-10 text-right text-xs text-gray-500 shrink-0">
                {pct}%
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}