import { Inbox, CheckSquare, Flame, X } from 'lucide-react'
import { StatCard } from './StatCard'
import type { PipelineStats } from '../../types/lead'

interface StatGridProps {
  stats: PipelineStats
}

export function StatGrid({ stats }: StatGridProps) {
  const qualifiedPct = Math.round(
    (stats.qualifiedLeads / stats.totalLeads) * 100,
  )
  const notQualifiedPct = Math.round(
    (stats.notQualifiedLeads / stats.totalLeads) * 100,
  )

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total leads"
        value={stats.totalLeads}
        icon={<Inbox size={16} />}
        delta="+18 this week"
        deltaColor="text-green-400"
      />
      <StatCard
        label="Qualified"
        value={stats.qualifiedLeads}
        icon={<CheckSquare size={16} />}
        delta={`${qualifiedPct}% of total`}
      />
      <StatCard
        label="Hot leads"
        value={stats.hotLeads}
        icon={<Flame size={16} />}
        delta="score ≥ 80"
        accentValue
      />
      <StatCard
        label="Not qualified"
        value={stats.notQualifiedLeads}
        icon={<X size={16} />}
        delta={`${notQualifiedPct}% of total`}
      />
    </div>
  )
}