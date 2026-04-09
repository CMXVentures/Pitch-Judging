import { useMemo, useState } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { getDomain, ALL_THEME_NAMES } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

type CountMode = 5 | 10 | 15;

const Frequency = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();
  const [mode, setMode] = useState<CountMode>(5);

  const data = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL_THEME_NAMES.forEach((t: string) => { counts[t] = 0; });
    people.forEach((p) => {
      p.themes.slice(0, mode).forEach((t) => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .filter(([_, c]) => c > 0);
  }, [people, mode]);

  const maxCount = data.length > 0 ? data[0][1] : 1;

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground">Frequency</h1>
          <p className="text-muted-foreground mt-1">How often each theme appears across the team</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 bg-secondary rounded-lg p-1">
            {([5, 10, 15] as CountMode[]).map((v) => (
              <button
                key={v}
                onClick={() => setMode(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${mode === v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                Top {v}
              </button>
            ))}
          </div>
          <PrintButton />
        </div>
      </motion.div>

      <div className="bg-card rounded-xl border border-border p-6 space-y-2">
        {data.map(([theme, count], i) => {
          const domain = getDomain(theme);
          const style = getDomainStyle(domain);
          return (
            <motion.div
              key={theme}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.02, duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="w-32 text-sm font-medium text-foreground text-right flex-shrink-0">{theme}</span>
              <div className="flex-1 h-7 bg-muted rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(count / maxCount) * 100}%` }}
                  transition={{ delay: 0.2 + i * 0.02, duration: 0.5, ease: "easeOut" }}
                  className="h-full rounded flex items-center justify-end pr-2"
                  style={{ backgroundColor: style.color }}
                >
                  <span className="text-[10px] font-bold text-primary-foreground">{count}</span>
                </motion.div>
              </div>
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: style.color }} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Frequency;
