import { useState } from "react";
import { Mail, Send } from "lucide-react";
import {
  SettingsNav,
  type SettingsSection,
} from "../components/settings/SettingsNav";
import { QualificationRulesForm } from "../components/settings/QualificationRulesForm";
import { SaveButton } from "../components/ui/SaveButton";
import { saveSettings } from "../utils/saveSettings";
import { LeadSourcesForm } from "../components/settings/LeadSourcesForm";

export function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("qualification");

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">
          Manage your qualification rules, lead sources, and preferences
        </p>
      </div>

      <SettingsNav
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {activeSection === "qualification" && <QualificationRulesForm />}

      {activeSection === "sources" && <LeadSourcesForm />}

      {activeSection === "notifications" && <NotificationsSection />}

      {activeSection === "workspace" && <WorkspaceSection />}
    </div>
  );
}

function WorkspaceSection() {
  const [businessName, setBusinessName] = useState("Coastal Realty Group");
  const [ownerEmail, setOwnerEmail] = useState("owner@coastalrealty.com");

  async function handleSave() {
    await saveSettings({
      section: "workspace",
      clientId: "demo-client",
      data: { businessName, ownerEmail },
    });
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 max-w-md">
      <h2 className="text-sm font-semibold text-gray-300 mb-4">
        Business info
      </h2>

      <label className="block mb-4">
        <span className="text-xs text-gray-500 mb-1.5 block">
          Business name
        </span>
        <input
          type="text"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
        />
      </label>

      <label className="block mb-6">
        <span className="text-xs text-gray-500 mb-1.5 block">Owner email</span>
        <input
          type="email"
          value={ownerEmail}
          onChange={(e) => setOwnerEmail(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
        />
      </label>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <SaveButton onSave={handleSave} />
      </div>
    </div>
  );
}

function NotificationsSection() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [telegramAlerts, setTelegramAlerts] = useState(true);

  async function handleSave() {
    await saveSettings({
      section: "notifications",
      clientId: "demo-client",
      data: { emailAlerts, telegramAlerts },
    });
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 max-w-md">
      <h2 className="text-sm font-semibold text-gray-300 mb-4">
        Notification preferences
      </h2>

      <button
        onClick={() => setEmailAlerts(!emailAlerts)}
        className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-xl border mb-3 transition-all ${
          emailAlerts
            ? "border-cyan-400 bg-cyan-400/5"
            : "border-white/10 hover:border-white/20"
        }`}
      >
        <span className="flex items-center gap-3 text-sm">
          <Mail
            size={16}
            className={emailAlerts ? "text-cyan-400" : "text-gray-500"}
          />
          <span className={emailAlerts ? "text-cyan-400" : "text-gray-400"}>
            Email alerts for hot leads
          </span>
        </span>
        <ToggleDot active={emailAlerts} />
      </button>

      <button
        onClick={() => setTelegramAlerts(!telegramAlerts)}
        className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-xl border mb-6 transition-all ${
          telegramAlerts
            ? "border-cyan-400 bg-cyan-400/5"
            : "border-white/10 hover:border-white/20"
        }`}
      >
        <span className="flex items-center gap-3 text-sm">
          <Send
            size={16}
            className={telegramAlerts ? "text-cyan-400" : "text-gray-500"}
          />
          <span className={telegramAlerts ? "text-cyan-400" : "text-gray-400"}>
            Telegram alerts for hot leads
          </span>
        </span>
        <ToggleDot active={telegramAlerts} />
      </button>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <SaveButton onSave={handleSave} />
      </div>
    </div>
  );
}

function ToggleDot({ active }: { active: boolean }) {
  return (
    <div
      className={`w-10 h-5 rounded-full flex items-center px-0.5 transition-colors ${
        active ? "bg-cyan-400" : "bg-white/10"
      }`}
    >
      <div
        className={`w-4 h-4 rounded-full bg-white transition-transform ${
          active ? "translate-x-4.5" : "translate-x-0"
        }`}
      />
    </div>
  );
}
