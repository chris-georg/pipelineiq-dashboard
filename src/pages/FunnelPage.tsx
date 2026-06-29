import { ConversionFunnel } from '../components/overview/ConversionFunnel'
import { mockLeads } from '../data/mockLeads'
import type { FunnelStep, PipelineStats } from '../types/lead'

function calculateStats(): PipelineStats {
  const totalLeads = mockLeads.length
  const hotLeads = mockLeads.filter((l) => l.status === 'hot').length
  const qualifiedLeads = mockLeads.filter(
    (l) => l.status === 'qualified',
  ).length
  const notQualifiedLeads = mockLeads.filter(
    (l) => l.status === 'not_qualified',
  ).length

  return {
    totalLeads,
    qualifiedLeads,
    hotLeads,
    notQualifiedLeads,
    avgResponseTimeSeconds: 47,
    responseTimeDeltaPct: 12,
  }
}

function buildFunnelSteps(stats: PipelineStats): FunnelStep[] {
  return [
    { label: 'Leads in', value: stats.totalLeads },
    { label: 'Qualified', value: stats.qualifiedLeads + stats.hotLeads },
    { label: 'Contacted', value: stats.hotLeads },
    { label: 'Closed', value: Math.max(1, Math.round(stats.hotLeads * 0.4)) },
  ]
}

export function FunnelPage() {
  const stats = calculateStats()
  const funnelSteps = buildFunnelSteps(stats)

  const dropoffs = funnelSteps.slice(1).map((step, i) => {
    const prev = funnelSteps[i]
    const dropped = prev.value - step.value
    const dropPct = prev.value === 0 ? 0 : Math.round((dropped / prev.value) * 100)
    return { from: prev.label, to: step.label, dropped, dropPct }
  })

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black">Funnel</h1>
        <p className="text-gray-400 text-sm mt-1">
          Where leads are won and lost · Coastal Realty Group
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ConversionFunnel steps={funnelSteps} />

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">
            Stage drop-off
          </h2>
          <div className="flex flex-col gap-3">
            {dropoffs.map((d) => (
              <div
                key={d.to}
                className="flex justify-between items-center text-sm border-b border-white/10 pb-3 last:border-0 last:pb-0"
              >
                <span className="text-gray-400">
                  {d.from} → {d.to}
                </span>
                <span className="text-gray-300">
                  -{d.dropped}{' '}
                  <span className="text-gray-500">({d.dropPct}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}