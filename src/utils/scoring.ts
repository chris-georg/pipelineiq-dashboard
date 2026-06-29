import type { LeadStatus } from '../types/lead'

export const STATUS_LABELS: Record<LeadStatus, string> = {
  hot: 'Hot lead',
  qualified: 'Qualified',
  not_qualified: 'Not qualified',
}

export function statusFromScore(score: number): LeadStatus {
  if (score >= 80) return 'hot'
  if (score >= 50) return 'qualified'
  return 'not_qualified'
}

export function scoreBarColorClass(points: number, max: number): string {
  const ratio = max === 0 ? 0 : points / max
  if (ratio >= 0.8) return 'bg-cyan-400'
  if (ratio >= 0.5) return 'bg-amber-400'
  return 'bg-gray-500'
}

export function statusRingColorClass(status: LeadStatus): string {
  if (status === 'hot') return 'border-cyan-400'
  if (status === 'qualified') return 'border-amber-400'
  return 'border-gray-500'
}

export function statusTextColorClass(status: LeadStatus): string {
  if (status === 'hot') return 'text-cyan-400'
  if (status === 'qualified') return 'text-amber-400'
  return 'text-gray-500'
}