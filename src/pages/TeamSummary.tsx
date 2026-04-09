import { useMemo } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { DOMAINS, getDomain } from "@/data/domains";
import { THEMES } from "@/data/themes";
import { getDomainStyle, DOMAIN_ORDER } from "@/utils/domainHelpers";
import { ThemeBadge } from "@/components/ThemeBadge";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

const TeamSummary = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();

  const { domainCounts, topThemes } = useMemo(() => {
    const themeCount: Record<string, number> = {};
    const dc: Record<string, number> = {};
    DOMAIN_ORDER.forEach((d) => { dc[d] = 0; });

    people.forEach((p) => {
      p.themes.slice(0, 5).forEach((t) => {
        themeCount[t] = (themeCount[t] || 0) + 1;
        dc[getDomain(t)] += 1;
      });
    });

    const top = Object.entries(themeCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return { domainCounts: dc, topThemes: top };
  }, [people]);

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Team Summary</h1>
          <p className="text-muted-foreground mt-1">Aggregate team strengths profile</p>
        </motion.div>
        <PrintButton />
      </div>

      {/* Domain totals table */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="text-left p-4 font-semibold text-foreground">Domain</th>
              <th className="text-center p-4 font-semibold text-foreground">Count</th>
              <th className="text-left p-4 font-semibold text-foreground">Contribution</th>
            </tr>
          </thead>
          <tbody>
            {DOMAIN_ORDER.map((d) => {
              const info = (DOMAINS as any)[d];
              const style = getDomainStyle(d);
              return (
                <tr key={d} className="border-b border-border/50">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: style.color }} />
                      <span className="font-medium text-foreground">{info.label}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center font-bold text-foreground">{domainCounts[d]}</td>
                  <td className="p-4 text-muted-foreground text-xs">{info.contribution}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>

      {/* Top 5 themes */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-serif text-foreground mb-4">Top 5 Team Themes</h2>
        <div className="space-y-4">
          {topThemes.map(([themeName, count]) => {
            const theme = (THEMES as any)[themeName];
            const style = getDomainStyle(getDomain(themeName));
            return (
              <div key={themeName} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0" style={{ backgroundColor: style.color }}>
                  {count}
                </span>
                <div>
                  <ThemeBadge theme={themeName} size="md" />
                  {theme && <p className="text-xs text-muted-foreground mt-1">{theme.shortDescription}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Team roster */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-serif text-foreground mb-4">Team Roster</h2>
        <div className="space-y-2">
          {people.map((p) => (
            <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-semibold flex-shrink-0">
                {p.firstName[0]}{p.lastName[0]}
              </div>
              <span className="font-medium text-sm text-foreground w-28">{p.firstName} {p.lastName}</span>
              <div className="flex flex-wrap gap-1">
                {p.themes.slice(0, 5).map((t) => (
                  <ThemeBadge key={t} theme={t} size="sm" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default TeamSummary;
