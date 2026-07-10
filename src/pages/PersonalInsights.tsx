import { useMemo, useState } from "react";
import { usePeople } from "@/contexts/PeopleContext";
import { THEMES } from "@/data/themes";
import { getDomain } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { motion } from "framer-motion";
import { Sparkles, User, Rocket, Heart, ThumbsDown, Quote, LayoutList, Table as TableIcon } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";

type ViewMode = "card" | "table";

const ATTRIBUTE_ROWS = [
  { label: "Theme Name", field: "name" },
  { label: "Domain", field: "domain" },
  { label: "I Am", field: "iAm" },
  { label: "I Will", field: "iWill" },
  { label: "What I Bring", field: "valueIBring" },
  { label: "What Energizes Me", field: "motivators" },
  { label: "What Drains Me", field: "demotivators" },
  { label: "What I Need", field: "needsIHave" },
  { label: "Watch Out For", field: "barrierLabel" },
  { label: "Descriptive Words", field: "descriptiveWords" },
] as const;

const PersonalInsights = () => {
  const { selectedPerson } = usePeople();
  const [view, setView] = useState<ViewMode>("card");

  const top10Themes = useMemo(() => {
    if (!selectedPerson) return [];
    return selectedPerson.themes.slice(0, 10).map((name) => {
      const t = (THEMES as Record<string, any>)[name];
      return { name, ...(t || {}) };
    }).filter((t) => t.name);
  }, [selectedPerson]);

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
      <div className="flex items-center justify-between no-print">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Personal Insights</h1>
          <p className="text-muted-foreground mt-1">{selectedPerson.firstName} {selectedPerson.lastName}'s Top {view === "card" ? "5 Signature" : "10"} Themes</p>
        </motion.div>
        <div className="flex items-center gap-2">
          <div className="flex bg-secondary rounded-lg p-0.5">
            <button
              onClick={() => setView("card")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${view === "card" ? "bg-card text-foreground shadow-sm font-medium" : "text-muted-foreground hover:text-foreground"}`}
            >
              <LayoutList className="w-4 h-4" /> Cards
            </button>
            <button
              onClick={() => setView("table")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${view === "table" ? "bg-card text-foreground shadow-sm font-medium" : "text-muted-foreground hover:text-foreground"}`}
            >
              <TableIcon className="w-4 h-4" /> Table
            </button>
          </div>
          <PrintButton />
        </div>
      </div>

      {/* Card View */}
      {view === "card" && (
        <div className="print-hide space-y-5">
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
                <div className="px-5 pb-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {theme.descriptiveWords.split(",").map((w: string) => (
                      <span key={w.trim()} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{w.trim()}</span>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">The Role I Play:</span> {theme.roleIPlay}</p>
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
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="print-hide">
          <InsightsTable themes={top10Themes} />
        </div>
      )}

      {/* Print: split into two pages of 5 */}
      <div className="print-only-table personal-insights-print">
        <div className="personal-insights-print-page">
          <div className="print-header mb-4">
            <h2 className="text-lg font-bold">{selectedPerson.firstName} {selectedPerson.lastName} — Personal Insights</h2>
            <p className="text-xs text-muted-foreground">{new Date().toLocaleDateString()} · Themes 1–5</p>
          </div>
          <InsightsTable themes={top10Themes.slice(0, 5)} startIndex={0} />
        </div>

        <div className="personal-insights-print-page">
          <div className="print-header mb-4">
            <h2 className="text-lg font-bold">{selectedPerson.firstName} {selectedPerson.lastName} — Personal Insights (continued)</h2>
            <p className="text-xs text-muted-foreground">{new Date().toLocaleDateString()} · Themes 6–10</p>
          </div>
          <InsightsTable themes={top10Themes.slice(5, 10)} startIndex={5} />
        </div>
      </div>
    </div>
  );
};

const InsightsTable = ({ themes, startIndex = 0 }: { themes: any[]; startIndex?: number }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-xs border-collapse guide-table">
      <thead>
        <tr>
          <th className="text-left p-2 bg-muted font-semibold text-muted-foreground border border-border sticky left-0 z-10 bg-muted min-w-[120px]">Attribute</th>
          {themes.map((t, i) => (
            <th key={i} className="text-center p-2 bg-muted font-semibold text-muted-foreground border border-border min-w-[100px]">#{startIndex + i + 1}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ATTRIBUTE_ROWS.map((row, ri) => (
          <tr key={row.field} className={ri % 2 === 1 ? "bg-muted/30" : ""}>
            <td className="p-2 font-semibold text-foreground border border-border sticky left-0 z-10 bg-card min-w-[120px]">
              {row.label}
            </td>
            {themes.map((theme, ci) => {
              const value = theme[row.field] || "";
              const isDomain = row.field === "domain";
              const isName = row.field === "name";
              const style = isDomain ? getDomainStyle(value) : null;

              return (
                <td
                  key={ci}
                  className={`p-2 border border-border text-foreground ${isName ? "font-bold" : ""}`}
                  style={isDomain ? { backgroundColor: style!.bg, color: style!.color, fontWeight: 600 } : undefined}
                >
                  {isDomain ? (value === "Relationship" ? "Relationship Building" : value === "Strategic" ? "Strategic Thinking" : value) : value}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default PersonalInsights;
