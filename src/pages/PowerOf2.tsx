import { useState, useMemo } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { THEMES } from "@/data/themes";
import { getDomain } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { ThemeBadge } from "@/components/ThemeBadge";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";

const PowerOf2 = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();
  const [personA, setPersonA] = useState(people[0]?.id || "");
  const [personB, setPersonB] = useState(people[1]?.id || "");

  const pA = people.find((p) => p.id === personA);
  const pB = people.find((p) => p.id === personB);

  const comparison = useMemo(() => {
    if (!pA || !pB) return null;
    const topA = pA.themes.slice(0, 5);
    const topB = pB.themes.slice(0, 5);
    const shared = topA.filter((t) => topB.includes(t));
    const uniqueA = topA.filter((t) => !topB.includes(t));
    const uniqueB = topB.filter((t) => !topA.includes(t));
    return { topA, topB, shared, uniqueA, uniqueB };
  }, [pA, pB]);

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Power of 2</h1>
          <p className="text-muted-foreground mt-1">Compare the strengths of any two team members</p>
        </motion.div>
        <PrintButton />
      </div>

      {/* Selectors */}
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Person A</label>
          <select value={personA} onChange={(e) => setPersonA(e.target.value)} className="w-full bg-card text-foreground text-sm rounded-lg px-3 py-2.5 border border-border focus:outline-none focus:ring-1 focus:ring-ring">
            {people.map((p) => <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}
          </select>
        </div>
        <div className="flex items-end pb-2">
          <Zap className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Person B</label>
          <select value={personB} onChange={(e) => setPersonB(e.target.value)} className="w-full bg-card text-foreground text-sm rounded-lg px-3 py-2.5 border border-border focus:outline-none focus:ring-1 focus:ring-ring">
            {people.map((p) => <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}
          </select>
        </div>
      </div>

      {comparison && pA && pB && (
        <div className="space-y-6">
          {/* Side by side top 5 */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-serif text-foreground mb-4">Top 5 Comparison</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{pA.firstName} {pA.lastName}</h3>
                <div className="space-y-1.5">
                  {comparison.topA.map((t, i) => (
                    <div key={t} className="flex items-center gap-2">
                      <span className="text-xs font-bold text-muted-foreground w-5">#{i+1}</span>
                      <ThemeBadge theme={t} size="md" />
                      {comparison.shared.includes(t) && <span className="text-[10px] text-muted-foreground">★ shared</span>}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{pB.firstName} {pB.lastName}</h3>
                <div className="space-y-1.5">
                  {comparison.topB.map((t, i) => (
                    <div key={t} className="flex items-center gap-2">
                      <span className="text-xs font-bold text-muted-foreground w-5">#{i+1}</span>
                      <ThemeBadge theme={t} size="md" />
                      {comparison.shared.includes(t) && <span className="text-[10px] text-muted-foreground">★ shared</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Shared themes */}
          {comparison.shared.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-serif text-foreground mb-4">Shared Themes</h2>
              <div className="space-y-3">
                {comparison.shared.map((t) => {
                  const theme = (THEMES as any)[t];
                  const style = getDomainStyle(getDomain(t));
                  return (
                    <div key={t} className="p-3 rounded-lg" style={{ backgroundColor: style.bg }}>
                      <ThemeBadge theme={t} size="lg" />
                      {theme && <p className="text-xs text-muted-foreground mt-1.5">{theme.shortDescription}</p>}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Combined contributions */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-serif text-foreground mb-4">Combined Contributions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: getDomainStyle(getDomain(comparison.uniqueA[0] || "Achiever")).color }}>
                  {pA.firstName} uniquely brings
                </h3>
                <div className="space-y-2">
                  {comparison.uniqueA.map((t) => {
                    const theme = (THEMES as any)[t];
                    return (
                      <div key={t} className="text-sm">
                        <ThemeBadge theme={t} size="sm" />
                        {theme && <span className="text-muted-foreground ml-2">— {theme.valueIBring}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: getDomainStyle(getDomain(comparison.uniqueB[0] || "Achiever")).color }}>
                  {pB.firstName} uniquely brings
                </h3>
                <div className="space-y-2">
                  {comparison.uniqueB.map((t) => {
                    const theme = (THEMES as any)[t];
                    return (
                      <div key={t} className="text-sm">
                        <ThemeBadge theme={t} size="sm" />
                        {theme && <span className="text-muted-foreground ml-2">— {theme.valueIBring}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default PowerOf2;
