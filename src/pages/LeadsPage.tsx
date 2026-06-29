import { useState } from "react";
import { LeadTable } from "../components/leads/LeadTable";
import { LeadDetailModal } from "../components/leads/LeadDetailModal";
import {
  LeadFilterBar,
  type FilterValue,
} from "../components/leads/LeadFilterBar";
import { mockLeads } from "../data/mockLeads";
import type { Lead } from "../types/lead";

export function LeadsPage() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filteredLeads =
    activeFilter === "all"
      ? mockLeads
      : mockLeads.filter((lead) => lead.status === activeFilter);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black">Leads</h1>
        <p className="text-gray-400 text-sm mt-1">
          All leads · Coastal Realty Group
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6">
        <LeadFilterBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0">
          <LeadTable leads={filteredLeads} onSelectLead={setSelectedLead} />
        </div>
      </div>

      <LeadDetailModal
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
      />
    </div>
  );
}
