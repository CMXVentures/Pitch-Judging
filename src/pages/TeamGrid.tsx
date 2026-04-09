import { useState, useMemo } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { getDomain, ALL_THEME_NAMES } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

type ViewMode = 5 | 10 | 34;

const TeamGrid = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();
  const [viewMode, setViewMode] = useState<ViewMode>(10);

  const visibleThemes = useMemo(() => {
    if (viewMode <= 10) {
      // Always show all 34 themes for Top 5 and Top 10
      return ALL_THEME_NAMES.slice().sort((a, b) => {
        const da = getDomain(a);
        const db = getDomain(b);
        if (da !== db) return da.localeCompare(db);
        return a.localeCompare(b);
      });
    }
    const themeSet = new Set<string>();
    people.forEach((p) => {
      p.themes.slice(0, viewMode).forEach((t) => themeSet.add(t));
    });
    return Array.from(themeSet).sort((a, b) => {
      const da = getDomain(a);
      const db = getDomain(b);
      if (da !== db) return da.localeCompare(db);
      return a.localeCompare(b);
    });
  }, [people, viewMode]);

  return (
    <div className="p-6 lg:p-8 max-w-full mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground">Team Grid</h1>
          <p className="text-muted-foreground mt-1">Theme distribution across team members</p>
        </div>
        <div className="flex items-center gap-2">
        <div className="flex gap-1 bg-secondary rounded-lg p-1">
          {([5, 10, 34] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setViewMode(v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Top {v}
            </button>
          ))}
        </div>
          <PrintButton />
        </div>
      </motion.div>

      <div className="bg-card rounded-xl border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-3 font-medium text-muted-foreground sticky left-0 bg-card z-10 min-w-[140px]">Name</th>
              {visibleThemes.map((theme) => {
                const style = getDomainStyle(getDomain(theme));
                return (
                  <th key={theme} className="p-2 font-medium text-center min-w-[44px]">
                    <div className="flex flex-col items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: style.color }} />
                      <span className="text-[10px] text-foreground whitespace-nowrap" style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}>
                        {theme}
                      </span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="p-3 sticky left-0 bg-card z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-[10px] font-semibold flex-shrink-0">
                      {person.firstName[0]}{person.lastName[0]}
                    </div>
                    <span className="font-medium text-foreground text-sm">{person.firstName}</span>
                  </div>
                </td>
                {visibleThemes.map((theme) => {
                  const rank = person.themes.indexOf(theme) + 1;
                  const inView = rank > 0 && rank <= viewMode;
                  const style = getDomainStyle(getDomain(theme));
                  return (
                    <td key={theme} className="p-1 text-center">
                      {inView ? (
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs ${
                            rank <= 5 ? "text-primary-foreground font-bold" :
                            rank <= 10 ? "font-medium" :
                            rank >= 30 ? "font-medium bg-muted text-muted-foreground" :
                            "font-medium text-foreground"
                          }`}
                          style={
                            rank <= 5 ? { backgroundColor: style.color } :
                            rank <= 10 ? { backgroundColor: style.bg, color: style.color } :
                            undefined
                          }
                        >
                          {rank}
                        </span>
                      ) : (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            {/* Totals row */}
            <tr className="bg-secondary/50 font-semibold">
              <td className="p-3 sticky left-0 bg-secondary/50 z-10 text-muted-foreground text-sm">Total</td>
              {visibleThemes.map((theme) => {
                const count = people.filter((p) => {
                  const r = p.themes.indexOf(theme) + 1;
                  return r > 0 && r <= viewMode;
                }).length;
                return (
                  <td key={theme} className="p-1 text-center text-sm text-foreground">{count}</td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamGrid;
