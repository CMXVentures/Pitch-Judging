import { useState } from "react";
import { useTeams } from "@/contexts/TeamsContext";
import { usePeople } from "@/contexts/PeopleContext";
import { Plus, Trash2, Edit2, Check, X, ChevronDown, ChevronRight, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TeamsTab = () => {
  const { teams, addTeam, renameTeam, deleteTeam, addMemberToTeam, removeMemberFromTeam } = useTeams();
  const { people } = usePeople();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleAdd = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    addTeam(trimmed);
    setNewName("");
  };

  const handleRename = (id: string) => {
    const trimmed = editName.trim();
    if (!trimmed) return;
    renameTeam(id, trimmed);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Create team */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="New team name..."
          className="flex-1 bg-secondary text-foreground text-sm rounded-lg px-3 py-2.5 border border-border focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
        />
        <button onClick={handleAdd} disabled={!newName.trim()} className="flex items-center gap-1.5 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          <Plus className="w-4 h-4" /> Create
        </button>
      </div>

      {teams.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm">No teams yet. Create your first team to start grouping people.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {teams
            .slice()
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((team) => {
              const isExpanded = expandedId === team.id;
              return (
                <motion.div key={team.id} layout className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="flex items-center gap-3 p-4">
                    <button onClick={() => setExpandedId(isExpanded ? null : team.id)} className="text-muted-foreground">
                      {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>

                    {editingId === team.id ? (
                      <div className="flex items-center gap-2 flex-1">
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleRename(team.id)}
                          className="flex-1 bg-secondary text-foreground text-sm rounded px-2 py-1 border border-border focus:outline-none focus:ring-1 focus:ring-ring"
                          autoFocus
                        />
                        <button onClick={() => handleRename(team.id)} className="text-primary"><Check className="w-4 h-4" /></button>
                        <button onClick={() => setEditingId(null)} className="text-muted-foreground"><X className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <>
                        <span className="font-medium text-foreground flex-1">{team.name}</span>
                        <span className="text-xs text-muted-foreground">{team.memberIds.length} member{team.memberIds.length !== 1 ? "s" : ""}</span>
                        <button onClick={() => { setEditingId(team.id); setEditName(team.name); }} className="text-muted-foreground hover:text-foreground">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        {deleteConfirm === team.id ? (
                          <div className="flex items-center gap-1.5 text-xs">
                            <span className="text-muted-foreground">Delete?</span>
                            <button onClick={() => { deleteTeam(team.id); setDeleteConfirm(null); }} className="text-destructive font-medium">Yes</button>
                            <button onClick={() => setDeleteConfirm(null)} className="text-muted-foreground">No</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(team.id)} className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-border overflow-hidden"
                      >
                        <div className="p-4 space-y-1.5">
                          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-2">Assign Members</p>
                          {people.map((p) => {
                            const isMember = team.memberIds.includes(p.id);
                            return (
                              <label key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
                                <input
                                  type="checkbox"
                                  checked={isMember}
                                  onChange={() => isMember ? removeMemberFromTeam(team.id, p.id) : addMemberToTeam(team.id, p.id)}
                                  className="rounded border-border"
                                />
                                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-[10px] font-semibold flex-shrink-0">
                                  {p.firstName[0]}{p.lastName[0]}
                                </div>
                                <span className="text-sm text-foreground">{p.firstName} {p.lastName}</span>
                              </label>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
        </div>
      )}
    </div>
  );
};

export default TeamsTab;
