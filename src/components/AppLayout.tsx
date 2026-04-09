import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { usePeople } from "@/contexts/PeopleContext";
import { useTeams } from "@/contexts/TeamsContext";
import {
  LayoutDashboard, Users, Grid3X3, BarChart3, PieChart, FileText,
  Lightbulb, ArrowLeftRight, List, Zap, Settings, Menu, X, Flame, BookOpen
} from "lucide-react";

const NAV_SECTIONS = [
  {
    label: "Reports",
    items: [
      { to: "/", icon: LayoutDashboard, label: "Dashboard" },
      { to: "/team-grid", icon: Grid3X3, label: "Team Grid" },
      { to: "/frequency", icon: BarChart3, label: "Frequency" },
      { to: "/domain-spark", icon: PieChart, label: "Domain Spark" },
      { to: "/team-summary", icon: FileText, label: "Team Summary" },
      { to: "/power-of-2", icon: Zap, label: "Power of 2" },
      { to: "/bring-and-need", icon: ArrowLeftRight, label: "Bring & Need" },
      { to: "/motivator-heatmap", icon: Flame, label: "Motivator Map" },
    ],
  },
  {
    label: "Individual",
    items: [
      { to: "/personal-insights", icon: Lightbulb, label: "Personal Insights" },
      { to: "/my-34", icon: List, label: "My 34" },
      { to: "/managers-guide", icon: BookOpen, label: "Manager's Guide" },
    ],
  },
  {
    label: "",
    items: [
      { to: "/management", icon: Settings, label: "Management" },
    ],
  },
];

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { people, selectedPersonId, setSelectedPersonId } = usePeople();
  const { teams, selectedTeamId, setSelectedTeamId, getFilteredPeople } = useTeams();
  const location = useLocation();

  const isIndividualPage = ["/personal-insights", "/bring-and-need", "/my-34", "/managers-guide"].includes(location.pathname);
  const filteredPeople = getFilteredPeople();

  return (
    <div className="flex h-screen overflow-hidden">
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col bg-sidebar text-sidebar-foreground transform transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg domain-bg-executing flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-base font-bold text-sidebar-accent-foreground tracking-tight" style={{ fontFamily: "DM Serif Display, serif" }}>Cascade</h1>
            <p className="text-[10px] text-sidebar-muted uppercase tracking-widest">Strengths Coach</p>
          </div>
          <button className="ml-auto lg:hidden text-sidebar-muted" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-4">
          {NAV_SECTIONS.map((section, si) => (
            <div key={si}>
              {section.label && (
                <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted px-2 mb-1.5">{section.label}</p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                      }`
                    }
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {isIndividualPage && (
          <div className="border-t border-sidebar-border p-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted px-2 mb-2">Selected Person</p>
            <select
              value={selectedPersonId || ""}
              onChange={(e) => setSelectedPersonId(e.target.value)}
              className="w-full bg-sidebar-accent text-sidebar-accent-foreground text-sm rounded-md px-3 py-2 border border-sidebar-border focus:outline-none focus:ring-1 focus:ring-sidebar-ring"
            >
              {filteredPeople.map((p) => (
                <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
              ))}
            </select>
          </div>
        )}
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card no-print lg:px-6">
          <button className="lg:hidden text-muted-foreground" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>

          {/* Global team selector */}
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <select
              value={selectedTeamId || ""}
              onChange={(e) => setSelectedTeamId(e.target.value || null)}
              className="text-sm font-medium bg-secondary rounded-md px-3 py-1.5 border-none focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="">All People ({people.length})</option>
              {teams
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((t) => (
                  <option key={t.id} value={t.id}>{t.name} ({t.memberIds.length})</option>
                ))}
            </select>
          </div>

          {isIndividualPage && (
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-muted-foreground">Viewing:</span>
              <select
                value={selectedPersonId || ""}
                onChange={(e) => setSelectedPersonId(e.target.value)}
                className="text-sm font-medium bg-secondary rounded-md px-3 py-1.5 border-none focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {filteredPeople.map((p) => (
                  <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
                ))}
              </select>
            </div>
          )}
        </header>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
