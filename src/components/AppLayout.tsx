import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { usePeople } from "@/contexts/PeopleContext";
import {
  LayoutDashboard, Users, Grid3X3, BarChart3, PieChart, FileText,
  Lightbulb, ArrowLeftRight, List, Zap, ChevronDown, Menu, X
} from "lucide-react";

const NAV_SECTIONS = [
  {
    label: "Team Reports",
    items: [
      { to: "/", icon: LayoutDashboard, label: "Dashboard" },
      { to: "/team-grid", icon: Grid3X3, label: "Team Grid" },
      { to: "/frequency", icon: BarChart3, label: "Frequency" },
      { to: "/domain-spark", icon: PieChart, label: "Domain Spark" },
      { to: "/team-summary", icon: FileText, label: "Team Summary" },
    ],
  },
  {
    label: "Individual Reports",
    items: [
      { to: "/personal-insights", icon: Lightbulb, label: "Personal Insights" },
      { to: "/bring-and-need", icon: ArrowLeftRight, label: "Bring & Need" },
      { to: "/my-34", icon: List, label: "My 34" },
    ],
  },
  {
    label: "Comparison",
    items: [
      { to: "/power-of-2", icon: Zap, label: "Power of 2" },
    ],
  },
  {
    label: "Management",
    items: [
      { to: "/people", icon: Users, label: "People" },
    ],
  },
];

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { people, selectedPersonId, setSelectedPersonId } = usePeople();
  const location = useLocation();

  const isIndividualPage = ["/personal-insights", "/bring-and-need", "/my-34"].includes(location.pathname);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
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
          {NAV_SECTIONS.map((section) => (
            <div key={section.label}>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted px-2 mb-1.5">{section.label}</p>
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

        {/* Person selector at bottom */}
        {isIndividualPage && (
          <div className="border-t border-sidebar-border p-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted px-2 mb-2">Selected Person</p>
            <select
              value={selectedPersonId || ""}
              onChange={(e) => setSelectedPersonId(e.target.value)}
              className="w-full bg-sidebar-accent text-sidebar-accent-foreground text-sm rounded-md px-3 py-2 border border-sidebar-border focus:outline-none focus:ring-1 focus:ring-sidebar-ring"
            >
              {people.map((p) => (
                <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
              ))}
            </select>
          </div>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card no-print lg:px-6">
          <button className="lg:hidden text-muted-foreground" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>
          {isIndividualPage && (
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-muted-foreground">Viewing:</span>
              <select
                value={selectedPersonId || ""}
                onChange={(e) => setSelectedPersonId(e.target.value)}
                className="text-sm font-medium bg-secondary rounded-md px-3 py-1.5 border-none focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {people.map((p) => (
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
