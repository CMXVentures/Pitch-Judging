import { useState, useMemo } from "react";
import { usePeople } from "@/contexts/PeopleContext";
import { getDomain, ALL_THEME_NAMES } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { motion } from "framer-motion";

type ViewMode = 5 | 10 | 34;

const TeamGrid = () => {
  const { people } = usePeople();
  const [viewMode, setViewMode] = useState<ViewMode>(10);

  const gridData = useMemo(() => {
    const allThemes = new Set<string>();
    people.forEach((p) => {
      p.themes.slice(0, viewMode).forEach((t) => allThemes.add(t));
    });
    
    // Sort themes by domain then alphabetically
    const sortedThemes = Array.from(allThemes).sort((a, b) => {
      const da = getDomain(a);
      const db = getDomain(b);
      if (da !== db) return da.localeCompare(db);
      return a.localeCompare(b);
    });

    return sortedThemes;
  }, [people, viewMode]);

  return (
    <div className="p-6 lg:p-8 max-w-full mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground">Team Grid</h1>
          <p className="text-muted-foreground mt-1">Theme distribution across team members</p>
        </div>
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
      </motion.div>

      <div className="bg-card rounded-xl border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-3 font-medium text-muted-foreground sticky left-0 bg-card z-10 min-w-[140px]">Theme</th>
              {people.map((p) => (
                <th key={p.id} className="p-3 font-medium text-foreground text-center min-w-[80px]">
                  <span className="text-xs">{p.firstName}</span>
                </th>
              ))}
              <th className="p-3 font-medium text-muted-foreground text-center min-w-[60px]">Total</th>
            </tr>
          </thead>
          <tbody>
            {gridData.map((theme) => {
              const domain = getDomain(theme);
              const style = getDomainStyle(domain);
              const total = people.filter((p) => p.themes.indexOf(theme) < viewMode && p.themes.includes(theme)).length;
              return (
                <tr key={theme} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="p-3 sticky left-0 bg-card z-10">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: style.color }} />
                      <span className="font-medium text-foreground">{theme}</span>
                    </span>
                  </td>
                  {people.map((p) => {
                    const rank = p.themes.indexOf(theme) + 1;
                    const inView = rank > 0 && rank <= viewMode;
                    return (
                      <td key={p.id} className="p-3 text-center">
                        {inView ? (
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${rank <= 5 ? "text-primary-foreground" : "font-medium"}`}
                            style={rank <= 5 ? { backgroundColor: style.color } : { backgroundColor: style.bg, color: style.color }}
                          >
                            {rank}
                          </span>
                        ) : (
                          <span className="text-muted-foreground/30">—</span>
                        )}
                      </td>
                    );
                  })}
                  <td className="p-3 text-center">
                    <span className="font-semibold text-foreground">{total}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamGrid;
