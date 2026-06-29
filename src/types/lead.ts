export type LeadStatus = 'hot' | 'qualified' | 'not_qualified'

export interface ScoreBreakdownItem {
  label: string
  points: number
  max: number
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string | null
  budget: number
  timelineDays: number
  hasMortgagePreApproval: boolean
  score: number
  status: LeadStatus
  source: 'website' | 'facebook' | 'google' | 'manual'
  receivedAt: string // ISO date string
  contactedAt: string | null
  breakdown: ScoreBreakdownItem[]
}

export interface FunnelStep {
  label: string
  value: number
}

export interface PipelineStats {
  totalLeads: number
  qualifiedLeads: number
  hotLeads: number
  notQualifiedLeads: number
  avgResponseTimeSeconds: number
  responseTimeDeltaPct: number
}

export interface QualificationRules {
  minBudget: number
  timelineOptions: {
    within30Days: boolean
    twoToThreeMonths: boolean
    threeToSixMonths: boolean
    sixPlusMonths: boolean
  }
  mortgageStatus: {
    preApproved: boolean
    inProcess: boolean
    none: boolean
  }
  minScoreRequired: number
}