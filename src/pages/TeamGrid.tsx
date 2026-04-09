import { useState, useMemo } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { getDomain, DOMAINS } from "@/data/domains";
import { getDomainStyle, DOMAIN_ORDER } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

type ViewMode = 5 | 10 | 15 | 34;

const DOMAIN_LABELS: Record<string, string> = {
  Strategic: "Strategic Thinking",
  Influencing: "Influencing",
  Relationship: "Relationship Building",
  Executing: "Executing",
};

const TeamGrid = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();
  const [viewMode, setViewMode] = useState<ViewMode>(10);

  // Group themes by domain in domain order
  const domainGroups = useMemo(() => {
    return DOMAIN_ORDER.map((domainKey) => {
      const domain = DOMAINS[domainKey];
      const themes = domain.themes.slice().sort((a: string, b: string) => a.localeCompare(b));
      return { key: domainKey, label: DOMAIN_LABELS[domainKey], themes };
    });
  }, []);

  const allThemes = useMemo(() => domainGroups.flatMap((g) => g.themes), [domainGroups]);

  // Domain totals per person: count of themes in view per domain
  const personDomainCounts = useMemo(() => {
    const map = new Map<string, Record<string, number>>();
    people.forEach((p) => {
      const counts: Record<string, number> = {};
      DOMAIN_ORDER.forEach((d) => { counts[d] = 0; });
      allThemes.forEach((theme) => {
        const rank = p.themes.indexOf(theme) + 1;
        if (rank > 0 && rank <= viewMode) {
          counts[getDomain(theme)]++;
        }
      });
      map.set(p.id, counts);
    });
    return map;
  }, [people, viewMode, allThemes]);

  // Total theme count per person in view
  const personThemeCount = useMemo(() => {
    const map = new Map<string, number>();
    people.forEach((p) => {
      let count = 0;
      allThemes.forEach((theme) => {
        const rank = p.themes.indexOf(theme) + 1;
        if (rank > 0 && rank <= viewMode) count++;
      });
      map.set(p.id, count);
    });
    return map;
  }, [people, viewMode, allThemes]);

  // Column totals
  const themeTotals = useMemo(() => {
    const map: Record<string, number> = {};
    allThemes.forEach((theme) => {
      map[theme] = people.filter((p) => {
        const r = p.themes.indexOf(theme) + 1;
        return r > 0 && r <= viewMode;
      }).length;
    });
    return map;
  }, [people, viewMode, allThemes]);

  // Domain column totals
  const domainTotals = useMemo(() => {
    const totals: Record<string, number> = {};
    DOMAIN_ORDER.forEach((d) => {
      totals[d] = 0;
      people.forEach((p) => {
        totals[d] += personDomainCounts.get(p.id)?.[d] || 0;
      });
    });
    return totals;
  }, [people, personDomainCounts]);

  return (
    <div className="p-4 lg:p-6 max-w-full mx-auto space-y-4">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground">Team Strengths Grid</h1>
          <p className="text-muted-foreground mt-1">{people.length} People</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 bg-secondary rounded-lg p-1">
            {([5, 10, 15, 34] as ViewMode[]).map((v) => (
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

      <div className="bg-card rounded-xl border border-border">
        <table className="w-full text-[11px] table-fixed team-grid-table border-collapse">
          {/* Domain header row */}
          <thead>
            <tr>
              <th className="sticky left-0 bg-card z-20 w-[90px]" rowSpan={2}></th>
              {domainGroups.map((group) => {
                const style = getDomainStyle(group.key);
                return (
                  <th
                    key={group.key}
                    colSpan={group.themes.length}
                    className="text-center text-[10px] font-bold text-white py-1 px-1"
                    style={{ backgroundColor: style.color }}
                  >
                    {group.label}
                  </th>
                );
              })}
              {/* Domain total columns header */}
              {DOMAIN_ORDER.map((d) => {
                const style = getDomainStyle(d);
                return (
                  <th key={`total-${d}`} className="text-center text-[9px] font-bold text-white py-1 w-[20px]" style={{ backgroundColor: style.color }}>
                    {DOMAIN_LABELS[d].split(" ").map((w) => w[0]).join("")}
                  </th>
                );
              })}
              <th className="text-center text-[9px] font-medium text-muted-foreground py-1 w-[24px] bg-card" rowSpan={2}>
                <span style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }} className="inline-block">Count</span>
              </th>
            </tr>
            {/* Theme names row */}
            <tr className="border-b border-border">
              {allThemes.map((theme) => {
                const style = getDomainStyle(getDomain(theme));
                return (
                  <th key={theme} className="text-center py-1 px-0" style={{ backgroundColor: `${style.color}20` }}>
                    <span
                      className="text-[8px] font-medium whitespace-nowrap leading-none inline-block"
                      style={{ writingMode: "vertical-lr", transform: "rotate(180deg)", color: style.color }}
                    >
                      {theme}
                    </span>
                  </th>
                );
              })}
              {/* Domain total sub-headers */}
              {DOMAIN_ORDER.map((d) => {
                const style = getDomainStyle(d);
                return <th key={`sub-${d}`} className="py-1" style={{ backgroundColor: `${style.color}15` }}></th>;
              })}
            </tr>
          </thead>
          <tbody>
            {people.map((person) => {
              const dc = personDomainCounts.get(person.id) || {};
              const tc = personThemeCount.get(person.id) || 0;
              return (
                <tr key={person.id} className="border-b border-border/40 hover:bg-secondary/30 transition-colors">
                  <td className="px-2 py-0.5 sticky left-0 bg-card z-10 text-xs font-medium text-foreground truncate">
                    {person.firstName} {person.lastName[0]}.
                  </td>
                  {allThemes.map((theme) => {
                    const rank = person.themes.indexOf(theme) + 1;
                    const inView = rank > 0 && rank <= viewMode;
                    const style = getDomainStyle(getDomain(theme));
                    return (
                      <td key={theme} className="px-0 py-0.5 text-center">
                        {inView ? (
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] ${
                              rank <= 5 ? "text-white font-bold" :
                              rank <= 10 ? "font-semibold" :
                              rank >= 30 ? "font-medium bg-muted text-muted-foreground" :
                              "font-medium text-foreground"
                            }`}
                            style={
                              rank <= 5 ? { backgroundColor: style.color } :
                              rank <= 10 ? { backgroundColor: `${style.color}25`, color: style.color } :
                              undefined
                            }
                          >
                            {rank}
                          </span>
                        ) : null}
                      </td>
                    );
                  })}
                  {/* Domain count cells */}
                  {DOMAIN_ORDER.map((d) => {
                    const style = getDomainStyle(d);
                    const count = dc[d] || 0;
                    return (
                      <td key={`dc-${d}`} className="text-center text-[10px] font-semibold py-0.5" style={{ backgroundColor: `${style.color}12`, color: style.color }}>
                        {count || ""}
                      </td>
                    );
                  })}
                  <td className="text-center text-[10px] font-semibold text-muted-foreground py-0.5">{tc}</td>
                </tr>
              );
            })}
            {/* Totals row */}
            <tr className="bg-secondary/50 font-semibold border-t border-border">
              <td className="px-2 py-1 sticky left-0 bg-secondary/50 z-10 text-muted-foreground text-xs">Total</td>
              {allThemes.map((theme) => (
                <td key={theme} className="px-0 py-1 text-center text-[10px] text-foreground">{themeTotals[theme] || ""}</td>
              ))}
              {DOMAIN_ORDER.map((d) => {
                const style = getDomainStyle(d);
                return (
                  <td key={`dt-${d}`} className="text-center text-[10px] font-bold py-1" style={{ color: style.color }}>
                    {domainTotals[d]}
                  </td>
                );
              })}
              <td className="text-center text-[10px] font-bold text-foreground py-1">
                {Object.values(domainTotals).reduce((a, b) => a + b, 0)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamGrid;
