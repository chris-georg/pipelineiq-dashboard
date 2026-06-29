import { LayoutDashboard, List, Filter, Settings, X } from "lucide-react";

interface SidebarProps {
  activePage: "overview" | "leads" | "funnel" | "settings";
  onNavigate: (page: "overview" | "leads" | "funnel" | "settings") => void;
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS = [
  { key: "overview" as const, label: "Overview", icon: LayoutDashboard },
  { key: "leads" as const, label: "Leads", icon: List },
  { key: "funnel" as const, label: "Funnel", icon: Filter },
  { key: "settings" as const, label: "Settings", icon: Settings },
];

export function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 h-full z-50 w-64 lg:w-48 shrink-0 bg-zinc-950 border-r border-white/10 flex flex-col p-4 transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="text-xl font-black">
            Pipeline<span className="text-cyan-400">IQ</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400">
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  onNavigate(item.key);
                  onClose();
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                  isActive
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}