import { Badge } from '../ui/Badge'
import { formatCurrency, formatTimeline, formatRelativeTime } from '../../utils/format'
import { STATUS_LABELS } from '../../utils/scoring'
import type { Lead } from '../../types/lead'

interface LeadTableProps {
  leads: Lead[]
  onSelectLead: (lead: Lead) => void
}

export function LeadTable({ leads, onSelectLead }: LeadTableProps) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs uppercase tracking-wide text-gray-500">
          <th className="pb-3 pr-3 font-medium">Name</th>
          <th className="pb-3 pr-3 font-medium">Budget</th>
          <th className="pb-3 pr-3 font-medium">Timeline</th>
          <th className="pb-3 pr-3 font-medium">Score</th>
          <th className="pb-3 pr-3 font-medium">Status</th>
          <th className="pb-3 font-medium">Received</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr
            key={lead.id}
            onClick={() => onSelectLead(lead)}
            className="border-t border-white/10 hover:bg-white/5 cursor-pointer transition-colors"
          >
            <td className="py-3 pr-3 font-medium text-white">{lead.name}</td>
            <td className="py-3 pr-3 text-gray-300">
              {formatCurrency(lead.budget)}
            </td>
            <td className="py-3 pr-3 text-gray-300">
              {formatTimeline(lead.timelineDays)}
            </td>
            <td className="py-3 pr-3 text-gray-300">{lead.score}</td>
            <td className="py-3 pr-3">
              <Badge label={STATUS_LABELS[lead.status]} variant={lead.status} />
            </td>
            <td className="py-3 text-gray-500">
              {formatRelativeTime(lead.receivedAt)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}