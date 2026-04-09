import { useTeams } from "@/contexts/TeamsContext";
import { usePeople } from "@/contexts/PeopleContext";
import { THEMES } from "@/data/themes";
import { getDomain } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";

const BringAndNeed = () => {
  const { selectedPerson } = usePeople();

  if (!selectedPerson) {
    return <div className="flex items-center justify-center h-full text-muted-foreground">Select a person to view</div>;
  }

  const top5 = selectedPerson.themes.slice(0, 5);

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Bring & Need</h1>
          <p className="text-muted-foreground mt-1">{selectedPerson.firstName} {selectedPerson.lastName}'s contributions and needs</p>
        </motion.div>
        <PrintButton />
      </div>

      <div className="space-y-5">
        {top5.map((themeName, i) => {
          const theme = (THEMES as any)[themeName];
          if (!theme) return null;
          const domain = getDomain(themeName);
          const style = getDomainStyle(domain);

          return (
            <motion.div
              key={themeName}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-xl border border-border overflow-hidden"
              style={{ borderLeft: `4px solid ${style.color}` }}
            >
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm" style={{ backgroundColor: style.color }}>
                    {i + 1}
                  </span>
                  <h2 className="text-lg font-serif text-foreground">{themeName}</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* I Bring */}
                  <div className="p-4 rounded-lg" style={{ backgroundColor: style.bg }}>
                    <div className="flex items-center gap-2 mb-3">
                      <ArrowRight className="w-4 h-4" style={{ color: style.color }} />
                      <h3 className="text-sm font-semibold" style={{ color: style.color }}>I Bring</h3>
                    </div>
                    <div className="space-y-1.5">
                      {theme.valueIBringDetailed.split("\n").filter((l: string) => l.trim()).map((line: string, idx: number) => (
                        <p key={idx} className="text-sm text-foreground">{line.trim()}</p>
                      ))}
                    </div>
                  </div>

                  {/* I Need */}
                  <div className="p-4 rounded-lg bg-secondary">
                    <div className="flex items-center gap-2 mb-3">
                      <ArrowLeft className="w-4 h-4 text-muted-foreground" />
                      <h3 className="text-sm font-semibold text-foreground">I Need</h3>
                    </div>
                    <div className="space-y-1.5">
                      {theme.needsIHaveDetailed.split("\n").filter((l: string) => l.trim()).map((line: string, idx: number) => (
                        <p key={idx} className="text-sm text-foreground">{line.trim()}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Metaphor */}
                <div className="mt-3 text-sm text-muted-foreground italic text-center">
                  ✦ {theme.metaphor}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default BringAndNeed;
