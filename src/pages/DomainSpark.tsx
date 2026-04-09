import { useMemo } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { DOMAINS, getDomain } from "@/data/domains";
import { getDomainStyle, DOMAIN_ORDER } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

const DOMAIN_LABELS: Record<string, string> = {
  Executing: "Executing",
  Influencing: "Influencing",
  Relationship: "Relationship Building",
  Strategic: "Strategic Thinking",
};

const DomainSpark = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();

  const data = useMemo(() => {
    return people.map((p) => {
      const counts: Record<string, number> = {};
      DOMAIN_ORDER.forEach((d) => { counts[d] = 0; });
      p.themes.slice(0, 5).forEach((t) => {
        const d = getDomain(t);
        counts[d] = (counts[d] || 0) + 1;
      });
      return { person: p, counts };
    });
  }, [people]);

  const teamTotals = useMemo(() => {
    const totals: Record<string, number> = {};
    DOMAIN_ORDER.forEach((d) => { totals[d] = 0; });
    data.forEach(({ counts }) => {
      DOMAIN_ORDER.forEach((d) => { totals[d] += counts[d]; });
    });
    return totals;
  }, [data]);

  const totalThemes = people.length * 5;

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Domain Spark</h1>
          <p className="text-muted-foreground mt-1">Domain distribution across the team's Top 5 themes</p>
        </motion.div>
        <PrintButton />
      </div>

      {/* Team pie chart (simplified as bars) */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-serif text-foreground mb-4">Team Domain Totals</h2>
        <div className="flex gap-2 h-8 rounded-lg overflow-hidden mb-4">
          {DOMAIN_ORDER.map((d) => {
            const pct = totalThemes > 0 ? (teamTotals[d] / totalThemes) * 100 : 0;
            const style = getDomainStyle(d);
            return pct > 0 ? (
              <motion.div
                key={d}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex items-center justify-center text-[10px] font-bold text-primary-foreground"
                style={{ backgroundColor: style.color }}
              >
                {Math.round(pct)}%
              </motion.div>
            ) : null;
          })}
        </div>
        <div className="flex flex-wrap gap-4">
          {DOMAIN_ORDER.map((d) => {
            const style = getDomainStyle(d);
            return (
              <div key={d} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: style.color }} />
                <span className="text-xs text-muted-foreground">{DOMAIN_LABELS[d]} ({teamTotals[d]})</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Per-person stacked bars */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-serif text-foreground mb-4">Per Person Breakdown</h2>
        <div className="space-y-3">
          {data.map(({ person, counts }, i) => (
            <div key={person.id} className="flex items-center gap-3">
              <span className="w-24 text-sm font-medium text-foreground text-right flex-shrink-0">{person.firstName}</span>
              <div className="flex-1 flex h-7 rounded-lg overflow-hidden gap-0.5">
                {DOMAIN_ORDER.map((d) => {
                  const pct = (counts[d] / 5) * 100;
                  const style = getDomainStyle(d);
                  return pct > 0 ? (
                    <motion.div
                      key={d}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                      className="flex items-center justify-center text-[10px] font-bold text-primary-foreground rounded-sm"
                      style={{ backgroundColor: style.color }}
                    >
                      {counts[d]}
                    </motion.div>
                  ) : null;
                })}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DomainSpark;
