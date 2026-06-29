import { useState } from "react";
import { StatGrid } from "../components/overview/StatGrid";
import { ConversionFunnel } from "../components/overview/ConversionFunnel";
import { ResponseTimeCard } from "../components/overview/ResponseTimeCard";
import { LeadTable } from "../components/leads/LeadTable";
import { LeadDetailModal } from "../components/leads/LeadDetailModal";
import { mockLeads } from "../data/mockLeads";
import type { PipelineStats, FunnelStep, Lead } from "../types/lead";

function calculateStats(): PipelineStats {
  const totalLeads = mockLeads.length;
  const hotLeads = mockLeads.filter((l) => l.status === "hot").length;
  const qualifiedLeads = mockLeads.filter(
    (l) => l.status === "qualified",
  ).length;
  const notQualifiedLeads = mockLeads.filter(
    (l) => l.status === "not_qualified",
  ).length;

  return {
    totalLeads,
    qualifiedLeads,
    hotLeads,
    notQualifiedLeads,
    avgResponseTimeSeconds: 47,
    responseTimeDeltaPct: 12,
  };
}

function buildFunnelSteps(stats: PipelineStats): FunnelStep[] {
  return [
    { label: "Leads in", value: stats.totalLeads },
    { label: "Qualified", value: stats.qualifiedLeads + stats.hotLeads },
    { label: "Contacted", value: stats.hotLeads },
    { label: "Closed", value: Math.max(1, Math.round(stats.hotLeads * 0.4)) },
  ];
}

function getRecentLeads(limit: number): Lead[] {
  return [...mockLeads]
    .sort(
      (a, b) =>
        new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime(),
    )
    .slice(0, limit);
}

export function OverviewPage() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const stats = calculateStats();
  const funnelSteps = buildFunnelSteps(stats);
  const recentLeads = getRecentLeads(5);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black">Overview</h1>
        <p className="text-gray-400 text-sm mt-1">
          Coastal Realty Group · Last 30 days
        </p>
      </div>

      <div className="mb-6">
        <StatGrid stats={stats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <ConversionFunnel steps={funnelSteps} />
        <ResponseTimeCard
          seconds={stats.avgResponseTimeSeconds}
          deltaPct={stats.responseTimeDeltaPct}
        />
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">
          Recent leads
        </h2>
        <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0">
          <LeadTable leads={recentLeads} onSelectLead={setSelectedLead} />
        </div>
      </div>

      <LeadDetailModal
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
      />
    </div>
  );
}
