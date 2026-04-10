import { useState } from "react";
import { motion } from "framer-motion";
import PeoplePage from "@/pages/PeoplePage";
import TeamsTab from "@/pages/TeamsTab";
import { usePeople } from "@/contexts/PeopleContext";
import { useTeams } from "@/contexts/TeamsContext";
import { ThemeBadge } from "@/components/ThemeBadge";
import { TeamBadge } from "@/components/TeamBadge";
import { Mail, Calendar, UserPlus, X, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { THEMES } from "@/data/themes";
import { Person } from "@/data/types";

const ALL_THEMES = Object.keys(THEMES).sort();

type Tab = "people" | "teams";

// Shared form component for add/edit
const PersonForm = ({
  initialData,
  onSubmit,
  submitLabel,
}: {
  initialData?: Person;
  onSubmit: (person: Omit<Person, "id" | "dateAdded">) => void;
  submitLabel: string;
}) => {
  const [firstName, setFirstName] = useState(initialData?.firstName ?? "");
  const [lastName, setLastName] = useState(initialData?.lastName ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [selectedThemes, setSelectedThemes] = useState<string[]>(initialData?.themes ?? []);
  const [themeSearch, setThemeSearch] = useState("");

  const availableThemes = ALL_THEMES.filter(
    (t) => !selectedThemes.includes(t) && t.toLowerCase().includes(themeSearch.toLowerCase())
  );

  const addTheme = (theme: string) => {
    setSelectedThemes((prev) => [...prev, theme]);
    setThemeSearch("");
  };

  const removeTheme = (theme: string) => {
    setSelectedThemes((prev) => prev.filter((t) => t !== theme));
  };

  const moveTheme = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= selectedThemes.length) return;
    const updated = [...selectedThemes];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setSelectedThemes(updated);
  };

  const canSubmit = firstName.trim() && lastName.trim() && selectedThemes.length >= 5;

  return (
    <div className="space-y-4 mt-2">
      <div className="grid grid-cols-2 gap-3">
        <Input placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        <Input placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      </div>
      <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

      <div>
        <label className="text-sm font-medium text-foreground">
          Themes ({selectedThemes.length}/34) — rank order, #1 = strongest (min 5)
        </label>
        {selectedThemes.length > 0 && (
          <div className="mt-2 space-y-1 max-h-48 overflow-y-auto border border-border rounded-lg p-2">
            {selectedThemes.map((theme, idx) => (
              <div key={theme} className="flex items-center gap-2 text-sm py-1 px-2 rounded bg-secondary/50">
                <span className="text-muted-foreground w-5 text-right text-xs">{idx + 1}</span>
                <span className="flex-1 text-foreground">{theme}</span>
                <button onClick={() => moveTheme(idx, -1)} disabled={idx === 0} className="text-muted-foreground hover:text-foreground disabled:opacity-30 text-xs">↑</button>
                <button onClick={() => moveTheme(idx, 1)} disabled={idx === selectedThemes.length - 1} className="text-muted-foreground hover:text-foreground disabled:opacity-30 text-xs">↓</button>
                <button onClick={() => removeTheme(theme)} className="text-muted-foreground hover:text-destructive"><X className="w-3 h-3" /></button>
              </div>
            ))}
          </div>
        )}
        {selectedThemes.length < 34 && (
          <div className="mt-2">
            <Input
              placeholder="Search themes to add..."
              value={themeSearch}
              onChange={(e) => setThemeSearch(e.target.value)}
            />
            <div className="mt-1 max-h-32 overflow-y-auto border border-border rounded-lg">
              {availableThemes.map((theme) => (
                <button
                  key={theme}
                  onClick={() => addTheme(theme)}
                  className="w-full text-left px-3 py-1.5 text-sm text-foreground hover:bg-secondary/50 transition-colors"
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Button
        onClick={() => onSubmit({ firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim(), themes: selectedThemes })}
        disabled={!canSubmit}
        className="w-full"
      >
        {submitLabel} ({selectedThemes.length}/34 themes)
      </Button>
    </div>
  );
};

const Management = () => {
  const [tab, setTab] = useState<Tab>("people");

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-serif text-foreground">Management</h1>
        <p className="text-muted-foreground mt-1">Manage people and team groupings</p>
      </motion.div>

      <div className="flex items-center justify-between">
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
        {tab === "people" && <AddPersonButton />}
      </div>

      {tab === "people" ? <PeoplePageInner /> : <TeamsTab />}
    </div>
  );
};

const AddPersonButton = () => {
  const { addPerson } = usePeople();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <UserPlus className="w-4 h-4" /> Add Person
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Person</DialogTitle>
        </DialogHeader>
        <PersonForm
          submitLabel="Add Person"
          onSubmit={(data) => {
            addPerson({
              ...data,
              id: String(Date.now()),
              dateAdded: new Date().toISOString().split("T")[0],
            });
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};

const EditPersonButton = ({ person }: { person: Person }) => {
  const { updatePerson } = usePeople();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="text-muted-foreground hover:text-foreground">
          <Edit2 className="w-3.5 h-3.5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit {person.firstName} {person.lastName}</DialogTitle>
        </DialogHeader>
        <PersonForm
          initialData={person}
          submitLabel="Save Changes"
          onSubmit={(data) => {
            updatePerson({ ...person, ...data });
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};

const PeoplePageInner = () => {
  const { people, removePerson } = usePeople();
  const { teams, addMemberToTeam, removeMemberFromTeam } = useTeams();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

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
                    {person.themes.length > 10 && (
                      <span className="text-xs text-muted-foreground self-center ml-1">+{person.themes.length - 10} more</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <EditPersonButton person={person} />

                {deleteConfirm === person.id ? (
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-muted-foreground">Delete?</span>
                    <button onClick={() => { removePerson(person.id); setDeleteConfirm(null); }} className="text-destructive font-medium">Yes</button>
                    <button onClick={() => setDeleteConfirm(null)} className="text-muted-foreground">No</button>
                  </div>
                ) : (
                  <button onClick={() => setDeleteConfirm(person.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}

                {teams.length > 0 && (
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
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Management;
