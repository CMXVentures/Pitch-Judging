import { useState } from "react";
import { usePeople } from "@/contexts/PeopleContext";
import { ThemeBadge } from "@/components/ThemeBadge";
import { getDomain } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";
import { UserPlus, Trash2, Mail, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const PeoplePage = () => {
  const { people, removePerson } = usePeople();

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif text-foreground">People</h1>
        <p className="text-muted-foreground mt-1">Manage team members and their CliftonStrengths profiles</p>
      </motion.div>

      <div className="space-y-3">
        {people.map((person, i) => (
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
                  <h3 className="font-semibold text-foreground">{person.firstName} {person.lastName}</h3>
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
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PeoplePage;
