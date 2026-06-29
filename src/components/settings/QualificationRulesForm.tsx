import { useState } from "react";
import type { QualificationRules } from "../../types/lead";
import { SaveButton } from "../ui/SaveButton";
import { saveSettings } from "../../utils/saveSettings";

const DEFAULT_RULES: QualificationRules = {
  minBudget: 250000,
  timelineOptions: {
    within30Days: true,
    twoToThreeMonths: true,
    threeToSixMonths: false,
    sixPlusMonths: false,
  },
  mortgageStatus: {
    preApproved: true,
    inProcess: true,
    none: false,
  },
  minScoreRequired: 50,
};

export function QualificationRulesForm() {
  const [rules, setRules] = useState<QualificationRules>(DEFAULT_RULES);

  function toggleTimeline(key: keyof QualificationRules["timelineOptions"]) {
    setRules((prev) => ({
      ...prev,
      timelineOptions: {
        ...prev.timelineOptions,
        [key]: !prev.timelineOptions[key],
      },
    }));
  }

  function toggleMortgage(key: keyof QualificationRules["mortgageStatus"]) {
    setRules((prev) => ({
      ...prev,
      mortgageStatus: {
        ...prev.mortgageStatus,
        [key]: !prev.mortgageStatus[key],
      },
    }));
  }

  async function handleSave() {
    await saveSettings({
      section: "qualification",
      clientId: "demo-client",
      data: rules,
    });
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6 max-w-2xl">
      <h2 className="text-sm font-semibold text-gray-300 mb-1">
        Qualification rules
      </h2>
      <p className="text-xs text-gray-500 mb-6">
        Define what counts as a qualified lead for your team.
      </p>

      {/* Minimum budget */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-300">Minimum budget</span>
          <span className="text-sm font-semibold text-cyan-400">
            ${(rules.minBudget / 1000).toFixed(0)}k
          </span>
        </div>
        <input
          type="range"
          min={50000}
          max={1000000}
          step={25000}
          value={rules.minBudget}
          onChange={(e) =>
            setRules((prev) => ({ ...prev, minBudget: Number(e.target.value) }))
          }
          className="w-full accent-cyan-400"
        />
      </div>

      {/* Timeline */}
      <div className="mb-6">
        <span className="text-sm text-gray-300 block mb-3">
          Acceptable timeline
        </span>
        <div className="flex flex-col gap-2">
          <CheckRow
            label="Within 30 days"
            checked={rules.timelineOptions.within30Days}
            onClick={() => toggleTimeline("within30Days")}
          />
          <CheckRow
            label="2–3 months"
            checked={rules.timelineOptions.twoToThreeMonths}
            onClick={() => toggleTimeline("twoToThreeMonths")}
          />
          <CheckRow
            label="3–6 months"
            checked={rules.timelineOptions.threeToSixMonths}
            onClick={() => toggleTimeline("threeToSixMonths")}
          />
          <CheckRow
            label="6+ months"
            checked={rules.timelineOptions.sixPlusMonths}
            onClick={() => toggleTimeline("sixPlusMonths")}
          />
        </div>
      </div>

      {/* Mortgage status */}
      <div className="mb-6">
        <span className="text-sm text-gray-300 block mb-3">
          Acceptable mortgage status
        </span>
        <div className="flex flex-col gap-2">
          <CheckRow
            label="Pre-approved"
            checked={rules.mortgageStatus.preApproved}
            onClick={() => toggleMortgage("preApproved")}
          />
          <CheckRow
            label="In process"
            checked={rules.mortgageStatus.inProcess}
            onClick={() => toggleMortgage("inProcess")}
          />
          <CheckRow
            label="None yet"
            checked={rules.mortgageStatus.none}
            onClick={() => toggleMortgage("none")}
          />
        </div>
      </div>

      {/* Minimum score */}
      <div className="mb-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-300">Minimum lead score</span>
          <span className="text-sm font-semibold text-cyan-400">
            {rules.minScoreRequired}/100
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={rules.minScoreRequired}
          onChange={(e) =>
            setRules((prev) => ({
              ...prev,
              minScoreRequired: Number(e.target.value),
            }))
          }
          className="w-full accent-cyan-400"
        />
      </div>

      <div className="flex items-right justify-end mt-4 border-t border-white/10 pt-4">
        <SaveButton onSave={handleSave} />
      </div>
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2 rounded-xl border text-left transition-all ${
        checked
          ? "border-cyan-400 bg-cyan-400/5 text-cyan-400"
          : "border-white/10 text-gray-400 hover:border-white/20"
      }`}
    >
      <div
        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
          checked ? "bg-cyan-400" : "border border-white/20"
        }`}
      >
        {checked && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#000"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <span className="text-sm">{label}</span>
    </button>
  );
}
