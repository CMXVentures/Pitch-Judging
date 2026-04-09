import { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { useTeams } from "@/contexts/TeamsContext";
import { usePeople } from "@/contexts/PeopleContext";
import { THEMES } from "@/data/themes";
import { getDomainStyle } from "@/utils/domainHelpers";
import { Printer } from "lucide-react";

interface SectionItem {
  text: string;
  themeName: string;
  domain: string;
}

const ManagersGuide = () => {
  const { getFilteredPeople } = useTeams();
  const { selectedPersonId, setSelectedPersonId } = usePeople();
  const people = getFilteredPeople();
  const printRef = useRef<HTMLDivElement>(null);

  // Auto-select first person if current selection not in filtered list
  const person = useMemo(() => {
    if (!people.length) return null;
    const found = people.find((p) => p.id === selectedPersonId);
    if (found) return found;
    setSelectedPersonId(people[0].id);
    return people[0];
  }, [people, selectedPersonId, setSelectedPersonId]);

  const sections = useMemo(() => {
    if (!person) return null;
    const top10 = person.themes.slice(0, 10);
    const collect = (field: string): SectionItem[] =>
      top10
        .map((name) => {
          const t = (THEMES as Record<string, any>)[name];
          return t ? { text: t[field] || "", themeName: name, domain: t.domain || "" } : null;
        })
        .filter((x): x is SectionItem => !!x && !!x.text);

    return {
      iAm: collect("iAm"),
      descriptiveWords: top10
        .flatMap((name) => {
          const t = (THEMES as Record<string, any>)[name];
          return t?.descriptiveWords ? t.descriptiveWords.split(",").map((w: string) => w.trim()) : [];
        })
        .filter((v, i, a) => a.indexOf(v) === i),
      valueIBring: collect("valueIBring"),
      iWill: collect("iWill"),
      motivators: collect("motivators"),
      demotivators: collect("demotivators"),
      needsIHave: collect("needsIHave"),
      barriers: collect("barrierLabel"),
      themes: top10.map((name) => {
        const t = (THEMES as Record<string, any>)[name];
        return { name, domain: t?.domain || "" };
      }),
    };
  }, [person]);

  if (!people.length) {
    return (
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-serif text-foreground">Manager's Guide</h1>
        <div className="text-center py-16 text-muted-foreground">
          <p>Select a team and person to generate their Manager's Guide.</p>
        </div>
      </div>
    );
  }

  if (!person || !sections) return null;

  const handlePrint = () => window.print();

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between no-print">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-serif text-foreground">Manager's Guide</h1>
          <p className="text-muted-foreground mt-1">How to work with {person.firstName}</p>
        </motion.div>
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors">
          <Printer className="w-4 h-4" /> Print / PDF
        </button>
      </div>

      <div ref={printRef} className="print-guide space-y-6">
        {/* Header */}
        <div className="bg-card rounded-xl border border-border p-6 print:border print:rounded-none print:p-4">
          <h2 className="text-2xl font-serif text-foreground">{person.firstName} {person.lastName}</h2>
          <p className="text-xs text-muted-foreground mt-1 print-only">{new Date().toLocaleDateString()}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {sections.themes.map((t) => {
              const style = getDomainStyle(t.domain);
              return (
                <span key={t.name} className="text-xs font-medium px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: style.color }}>
                  {t.name}
                </span>
              );
            })}
          </div>
        </div>

        {/* Sections */}
        <GuideSection title="Who I Am" subtitle="Identity statements" items={sections.iAm}>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {sections.descriptiveWords.map((w) => (
              <span key={w} className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">{w}</span>
            ))}
          </div>
        </GuideSection>

        <GuideSection title="What I Bring" subtitle="What can you count on me for?" items={sections.valueIBring} />
        <GuideSection title="What I Will Do" subtitle="How will I show up?" items={sections.iWill} />
        <GuideSection title="What Energizes Me" subtitle="Give me more of this" items={sections.motivators} variant="positive" />
        <GuideSection title="What Drains Me" subtitle="Avoid putting me in these situations" items={sections.demotivators} variant="negative" />
        <GuideSection title="What I Need" subtitle="To do my best work, I need..." items={sections.needsIHave} />
        <GuideSection title="Watch Out For" subtitle="When my strengths are overused, I might come across as..." items={sections.barriers} variant="caution" />
      </div>
    </div>
  );
};

const GuideSection = ({
  title, subtitle, items, variant, children,
}: {
  title: string; subtitle: string; items: SectionItem[]; variant?: "positive" | "negative" | "caution"; children?: React.ReactNode;
}) => {
  const dotColor = variant === "positive" ? "bg-emerald-500" : variant === "negative" ? "bg-amber-500" : variant === "caution" ? "bg-red-400" : "bg-primary";

  return (
    <div className="bg-card rounded-xl border border-border p-5 print:rounded-none print:border print:p-3 print:break-inside-avoid">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="text-xs text-muted-foreground mb-3">{subtitle}</p>
      <ul className="space-y-1.5">
        {items.map((item, i) => {
          const style = getDomainStyle(item.domain);
          return (
            <li key={i} className="flex items-start gap-2 text-sm text-foreground">
              <span className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: style.color }} />
              <span className="flex-1">{item.text}</span>
              <span className="text-[10px] text-muted-foreground flex-shrink-0">{item.themeName}</span>
            </li>
          );
        })}
      </ul>
      {children}
    </div>
  );
};

export default ManagersGuide;
