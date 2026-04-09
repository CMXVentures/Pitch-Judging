import { useState } from "react";
import { motion } from "framer-motion";
import PeoplePage from "@/pages/PeoplePage";
import TeamsTab from "@/pages/TeamsTab";

type Tab = "people" | "teams";

const Management = () => {
  const [tab, setTab] = useState<Tab>("people");

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif text-foreground">Management</h1>
        <p className="text-muted-foreground mt-1">Manage people and team groupings</p>
      </motion.div>

      <div className="flex gap-1 bg-secondary rounded-lg p-1 w-fit">
        {(["people", "teams"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
              tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "people" ? <PeopleTab /> : <TeamsTab />}
    </div>
  );
};

// Inline the people tab content (re-uses PeoplePage but without its own header)
const PeopleTab = () => {
  return <PeoplePageInner />;
};

// We need to import the people page content without the outer wrapper
import { usePeople } from "@/contexts/PeopleContext";
import { useTeams } from "@/contexts/TeamsContext";
import { ThemeBadge } from "@/components/ThemeBadge";
import { TeamBadge } from "@/components/TeamBadge";
import { Mail, Calendar } from "lucide-react";

const PeoplePageInner = () => {
  const { people } = usePeople();
  const { teams, addMemberToTeam, removeMemberFromTeam } = useTeams();

  return (
    <div className="space-y-3">
      {people.map((person, i) => {
        const personTeams = teams.filter((t) => t.memberIds.includes(person.id));
        return (
          <motion.div
            key={person.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl border border-border p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold flex-shrink-0">
                  {person.firstName[0]}{person.lastName[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-foreground">{person.firstName} {person.lastName}</h3>
                    {personTeams.map((t) => (
                      <TeamBadge key={t.id} name={t.name} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{person.email}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{person.dateAdded}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {person.themes.slice(0, 10).map((t, idx) => (
                      <ThemeBadge key={t} theme={t} rank={idx + 1} showRank={idx < 5} size="sm" />
                    ))}
                    <span className="text-xs text-muted-foreground self-center ml-1">+{person.themes.length - 10} more</span>
                  </div>
                </div>
              </div>

              {/* Team assignment dropdown */}
              {teams.length > 0 && (
                <div className="flex-shrink-0">
                  <details className="relative">
                    <summary className="text-xs text-muted-foreground cursor-pointer hover:text-foreground px-2 py-1 rounded border border-border bg-secondary list-none">
                      Teams ▾
                    </summary>
                    <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg p-2 z-20 min-w-[160px]">
                      {teams.map((t) => {
                        const isMember = t.memberIds.includes(person.id);
                        return (
                          <label key={t.id} className="flex items-center gap-2 p-1.5 rounded hover:bg-secondary/50 cursor-pointer text-sm">
                            <input
                              type="checkbox"
                              checked={isMember}
                              onChange={() => isMember ? removeMemberFromTeam(t.id, person.id) : addMemberToTeam(t.id, person.id)}
                              className="rounded border-border"
                            />
                            <span className="text-foreground">{t.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  </details>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Management;
