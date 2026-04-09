import { useMemo } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { DOMAINS } from "@/data/domains";
import { getDomainStyle, DOMAIN_ORDER } from "@/utils/domainHelpers";
import { ThemeBadge } from "@/components/ThemeBadge";
import { Users, TrendingUp, BarChart3, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { PrintButton } from "@/components/PrintButton";

const Dashboard = () => {
  const { getFilteredPeople } = useTeams();
  const people = getFilteredPeople();

  const stats = useMemo(() => {
    const themeCount: Record<string, number> = {};
    const domainCount: Record<string, number> = {};

    people.forEach((p) => {
      p.themes.slice(0, 5).forEach((t) => {
        themeCount[t] = (themeCount[t] || 0) + 1;
      });
    });

    // Count domain distribution across all top 5s
    DOMAIN_ORDER.forEach((d) => { domainCount[d] = 0; });
    Object.entries(themeCount).forEach(([theme, count]) => {
      const domainKey = Object.entries(DOMAINS).find(([_, d]) => (d as any).themes.includes(theme))?.[0];
      if (domainKey) domainCount[domainKey] += count;
    });

    const topThemes = Object.entries(themeCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    return { themeCount, domainCount, topThemes, totalThemes: people.length * 5 };
  }, [people]);

  const cards = [
    { label: "Team Members", value: people.length, icon: Users, color: "domain-executing" },
    { label: "Total Top-5 Themes", value: stats.totalThemes, icon: TrendingUp, color: "domain-influencing" },
    { label: "Unique Themes in Top 5", value: Object.keys(stats.themeCount).length, icon: BarChart3, color: "domain-relationship" },
    { label: "Domains Covered", value: Object.values(stats.domainCount).filter((v) => v > 0).length, icon: Layers, color: "domain-strategic" },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-3xl font-serif text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Team strengths overview at a glance</p>
        </motion.div>
        <PrintButton />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-card rounded-xl border border-border p-5 flex flex-col gap-3"
          >
            <div className={`w-9 h-9 rounded-lg ${c.color === "domain-executing" ? "domain-bg-executing-light" : c.color === "domain-influencing" ? "domain-bg-influencing-light" : c.color === "domain-relationship" ? "domain-bg-relationship-light" : "domain-bg-strategic-light"} flex items-center justify-center`}>
              <c.icon className={`w-4 h-4 ${c.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{c.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Domain Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.35 }}
          className="bg-card rounded-xl border border-border p-6"
        >
          <h2 className="text-lg font-serif text-foreground mb-4">Domain Distribution</h2>
          <div className="space-y-3">
            {DOMAIN_ORDER.map((domain) => {
              const info = (DOMAINS as any)[domain];
              const style = getDomainStyle(domain);
              const count = stats.domainCount[domain] || 0;
              const pct = stats.totalThemes > 0 ? (count / stats.totalThemes) * 100 : 0;
              return (
                <div key={domain} className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium" style={{ color: style.color }}>{info.label}</span>
                    <span className="text-xs text-muted-foreground">{count} themes ({Math.round(pct)}%)</span>
                  </div>
                  <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: style.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Top Themes */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.35 }}
          className="bg-card rounded-xl border border-border p-6"
        >
          <h2 className="text-lg font-serif text-foreground mb-4">Most Common Themes (Top 5s)</h2>
          <div className="space-y-2.5">
            {stats.topThemes.map(([theme, count]) => (
              <div key={theme} className="flex items-center justify-between">
                <ThemeBadge theme={theme} size="sm" />
                <div className="flex items-center gap-2">
                  <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-foreground/20"
                      style={{ width: `${(count / people.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground w-8 text-right">{count}/{people.length}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Team Roster */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.35 }}
        className="bg-card rounded-xl border border-border p-6"
      >
        <h2 className="text-lg font-serif text-foreground mb-4">Team Roster</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {people.map((p) => (
            <div key={p.id} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold flex-shrink-0">
                {p.firstName[0]}{p.lastName[0]}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">{p.firstName} {p.lastName}</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {p.themes.slice(0, 5).map((t) => (
                    <ThemeBadge key={t} theme={t} size="sm" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
