import { usePeople } from "@/contexts/PeopleContext";
import { useTeams } from "@/contexts/TeamsContext";
import { THEMES } from "@/data/themes";
import { getDomain } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { Sparkles, User, Rocket, Heart, ThumbsDown, Quote } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";

const PersonalInsights = () => {
  const { selectedPerson } = usePeople();

  if (!selectedPerson) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Select a person to view their insights
      </div>
    );
  }

  const top5 = selectedPerson.themes.slice(0, 5);

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Personal Insights</h1>
          <p className="text-muted-foreground mt-1">{selectedPerson.firstName} {selectedPerson.lastName}'s Top 5 Signature Themes</p>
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
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center gap-4 p-5" style={{ borderLeft: `4px solid ${style.color}` }}>
                <span className="w-10 h-10 rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg" style={{ backgroundColor: style.color }}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <h2 className="text-xl font-serif text-foreground">{themeName}</h2>
                  <p className="text-sm text-muted-foreground">{theme.shortDescription}</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: style.bg, color: style.color }}>
                  {(domain === "Relationship" ? "Relationship Building" : domain === "Strategic" ? "Strategic Thinking" : domain)}
                </span>
              </div>

              {/* Body */}
              <div className="px-5 pb-5 space-y-4">
                {/* Descriptive words */}
                <div className="flex flex-wrap gap-1.5">
                  {theme.descriptiveWords.split(",").map((w: string) => (
                    <span key={w.trim()} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{w.trim()}</span>
                  ))}
                </div>

                {/* Role */}
                <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">The Role I Play:</span> {theme.roleIPlay}</p>

                {/* Grid of insights */}
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { icon: User, label: "I Am (Being)", value: theme.iAm },
                    { icon: Rocket, label: "I Will (Doing)", value: theme.iWill },
                    { icon: Sparkles, label: "Value I Bring", value: theme.valueIBring },
                    { icon: Heart, label: "Needs I Have", value: theme.needsIHave },
                    { icon: Heart, label: "My Motivators", value: theme.motivators },
                    { icon: ThumbsDown, label: "My Demotivators", value: theme.demotivators },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50">
                      <item.icon className="w-3.5 h-3.5 mt-0.5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{item.label}</p>
                        <p className="text-sm text-foreground mt-0.5 capitalize">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Metaphor */}
                <div className="flex items-start gap-2 p-3 rounded-lg bg-secondary/30 border border-border/50">
                  <Quote className="w-3.5 h-3.5 mt-0.5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Metaphor</p>
                    <p className="text-sm text-foreground mt-0.5 italic">{theme.metaphor}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonalInsights;
