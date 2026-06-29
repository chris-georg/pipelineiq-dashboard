import { X } from 'lucide-react'
import { Badge } from '../ui/Badge'
import { ScoreBar } from './ScoreBar'
import { formatCurrency, formatTimeline } from '../../utils/format'
import { STATUS_LABELS, statusRingColorClass, statusTextColorClass } from '../../utils/scoring'
import type { Lead } from '../../types/lead'

interface LeadDetailModalProps {
  lead: Lead | null
  onClose: () => void
}

export function LeadDetailModal({ lead, onClose }: LeadDetailModalProps) {
  if (!lead) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-6">
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white"
        >
          <X size={16} />
        </button>

        <div className="flex justify-between items-start mb-6 pr-8">
          <div>
            <h2 className="text-xl font-black text-white">{lead.name}</h2>
            <p className="text-sm text-gray-400 mt-1">
              {formatCurrency(lead.budget)} budget ·{' '}
              {formatTimeline(lead.timelineDays)}
            </p>
          </div>
          <Badge label={STATUS_LABELS[lead.status]} variant={lead.status} />
        </div>

        <div className="flex items-center gap-4 mb-6 py-4 border-t border-b border-white/10">
          <div
            className={`w-16 h-16 rounded-full border-2 flex items-center justify-center shrink-0 ${statusRingColorClass(lead.status)}`}
          >
            <span
              className={`font-black text-xl ${statusTextColorClass(lead.status)}`}
            >
              {lead.score}
            </span>
          </div>
          <div className="text-xs text-gray-400">
            Lead score
            <br />
            <span className="text-gray-300">out of 100</span>
          </div>
        </div>

        <div>
          {lead.breakdown.map((b) => (
            <ScoreBar key={b.label} label={b.label} points={b.points} max={b.max} />
          ))}
        </div>
      </div>
    </div>
  )
}