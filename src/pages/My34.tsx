import { usePeople } from "@/contexts/PeopleContext";
import { useTeams } from "@/contexts/TeamsContext";
import { THEMES } from "@/data/themes";
import { getDomain } from "@/data/domains";
import { getDomainStyle, getThemeTier } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

const TIER_CONFIG = {
  dominant: { label: "Dominant Themes (1–5)", opacity: "1" },
  supporting: { label: "Supporting Themes (6–10)", opacity: "0.85" },
  contributing: { label: "Contributing Themes (11–29)", opacity: "0.65" },
  lesser: { label: "Lesser Themes (30–34)", opacity: "0.4" },
};

const My34 = () => {
  const { selectedPerson } = usePeople();

  if (!selectedPerson) {
    return <div className="flex items-center justify-center h-full text-muted-foreground">Select a person to view</div>;
  }

  const tiers = {
    dominant: selectedPerson.themes.slice(0, 5),
    supporting: selectedPerson.themes.slice(5, 10),
    contributing: selectedPerson.themes.slice(10, 29),
    lesser: selectedPerson.themes.slice(29, 34),
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">My 34</h1>
          <p className="text-muted-foreground mt-1">All 34 CliftonStrengths for {selectedPerson.firstName} {selectedPerson.lastName}</p>
        </motion.div>
        <PrintButton />
      </div>

      {(Object.entries(tiers) as [keyof typeof TIER_CONFIG, string[]][]).map(([tier, themes]) => (
        <motion.div
          key={tier}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{TIER_CONFIG[tier].label}</h2>
          <div className="space-y-1">
            {themes.map((themeName, i) => {
              const rank = tier === "dominant" ? i + 1 : tier === "supporting" ? i + 6 : tier === "contributing" ? i + 11 : i + 30;
              const theme = (THEMES as any)[themeName];
              const domain = getDomain(themeName);
              const style = getDomainStyle(domain);
              const isDominant = tier === "dominant";
              const isLesser = tier === "lesser";

              return (
                <div
                  key={themeName}
                  className={`flex items-center gap-3 p-3 rounded-lg border border-border/50 transition-colors hover:bg-secondary/30 ${isLesser ? "opacity-50" : ""}`}
                  style={isDominant ? { borderLeft: `4px solid ${style.color}` } : undefined}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${isDominant ? "text-primary-foreground font-bold" : "font-medium"}`}
                    style={isDominant ? { backgroundColor: style.color } : { backgroundColor: style.bg, color: style.color }}
                  >
                    {rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className={`font-medium text-sm text-foreground ${isDominant ? "font-semibold" : ""}`}>{themeName}</span>
                    {theme && (isDominant || tier === "supporting") && (
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{theme.shortDescription}</p>
                    )}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: style.bg, color: style.color }}>
                    {domain === "Relationship" ? "Rel" : domain === "Strategic" ? "Str" : domain.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default My34;
