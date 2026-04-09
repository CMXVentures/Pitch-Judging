import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTeams } from "@/contexts/TeamsContext";
import { THEMES } from "@/data/themes";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Flame, CloudRain } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";

interface HeatItem {
  text: string;
  count: number;
  people: string[];
}

const MotivatorHeatmap = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();

  const { motivators, demotivators, total } = useMemo(() => {
    const motMap = new Map<string, Set<string>>();
    const demMap = new Map<string, Set<string>>();

    people.forEach((person) => {
      const fullName = `${person.firstName} ${person.lastName}`;
      person.themes.slice(0, 10).forEach((themeName) => {
        const theme = (THEMES as Record<string, any>)[themeName];
        if (!theme) return;

        if (theme.motivators) {
          const key = theme.motivators.trim();
          if (!motMap.has(key)) motMap.set(key, new Set());
          motMap.get(key)!.add(fullName);
        }
        if (theme.demotivators) {
          const key = theme.demotivators.trim();
          if (!demMap.has(key)) demMap.set(key, new Set());
          demMap.get(key)!.add(fullName);
        }
      });
    });

    const toSorted = (map: Map<string, Set<string>>): HeatItem[] =>
      Array.from(map.entries())
        .map(([text, set]) => ({ text, count: set.size, people: Array.from(set).sort() }))
        .sort((a, b) => b.count - a.count || a.text.localeCompare(b.text));

    return { motivators: toSorted(motMap), demotivators: toSorted(demMap), total: people.length };
  }, [people]);

  if (people.length === 0) {
    return (
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        <h1 className="text-3xl font-serif text-foreground">Motivator Map</h1>
        <div className="text-center py-16 text-muted-foreground">
          <p>No people in this team yet. Go to Management → Teams to add members.</p>
        </div>
      </div>
    );
  }

  const maxMot = motivators[0]?.count || 1;
  const maxDem = demotivators[0]?.count || 1;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Motivator Map</h1>
          <p className="text-muted-foreground mt-1">What energizes and drains your team — based on top 10 themes</p>
        </motion.div>
        <PrintButton />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Motivators */}
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold text-foreground">What Energizes Us</h2>
          </div>
          {motivators.map((item, i) => (
            <HeatRow key={item.text} item={item} total={total} max={maxMot} variant="positive" index={i} />
          ))}
        </motion.div>

        {/* Demotivators */}
        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <CloudRain className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-foreground">What Drains Us</h2>
          </div>
          {demotivators.map((item, i) => (
            <HeatRow key={item.text} item={item} total={total} max={maxDem} variant="negative" index={i} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const HeatRow = ({ item, total, max, variant, index }: { item: HeatItem; total: number; max: number; variant: "positive" | "negative"; index: number }) => {
  const pct = (item.count / max) * 100;
  const isPositive = variant === "positive";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
          className="relative bg-card rounded-lg border border-border p-3 overflow-hidden cursor-default"
        >
          {/* Heat bar */}
          <div
            className={`absolute inset-y-0 left-0 ${isPositive ? "bg-emerald-500/15" : "bg-amber-500/15"}`}
            style={{ width: `${pct}%` }}
          />
          <div className="relative flex items-center justify-between gap-3">
            <span className="text-sm text-foreground capitalize">{item.text}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${
              isPositive ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/20 text-amber-700 dark:text-amber-400"
            }`}>
              {item.count} of {total}
            </span>
          </div>
          {/* Inline names for print */}
          <div className="print-only relative mt-1">
            <p className="text-[9px] text-muted-foreground">{item.people.join(", ")}</p>
          </div>
        </motion.div>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <p className="font-semibold text-xs mb-1">{isPositive ? "Energizes" : "Drains"}:</p>
        <p className="text-xs">{item.people.join(", ")}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default MotivatorHeatmap;
