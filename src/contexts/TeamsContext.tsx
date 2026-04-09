import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { usePeople } from "@/contexts/PeopleContext";
import { Team, Person } from "@/data/types";

interface TeamsContextType {
  teams: Team[];
  selectedTeamId: string | null;
  setSelectedTeamId: (id: string | null) => void;
  addTeam: (name: string) => void;
  renameTeam: (id: string, name: string) => void;
  deleteTeam: (id: string) => void;
  addMemberToTeam: (teamId: string, personId: string) => void;
  removeMemberFromTeam: (teamId: string, personId: string) => void;
  getFilteredPeople: () => Person[];
}

const TeamsContext = createContext<TeamsContextType | null>(null);

export const TeamsProvider = ({ children }: { children: ReactNode }) => {
  const { people } = usePeople();
  const [teams, setTeams] = useState<Team[]>([]);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  const addTeam = useCallback((name: string) => {
    setTeams((prev) => [...prev, { id: crypto.randomUUID(), name, memberIds: [] }]);
  }, []);

  const renameTeam = useCallback((id: string, name: string) => {
    setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
  }, []);

  const deleteTeam = useCallback((id: string) => {
    setTeams((prev) => prev.filter((t) => t.id !== id));
    setSelectedTeamId((prev) => (prev === id ? null : prev));
  }, []);

  const addMemberToTeam = useCallback((teamId: string, personId: string) => {
    setTeams((prev) =>
      prev.map((t) =>
        t.id === teamId && !t.memberIds.includes(personId)
          ? { ...t, memberIds: [...t.memberIds, personId] }
          : t
      )
    );
  }, []);

  const removeMemberFromTeam = useCallback((teamId: string, personId: string) => {
    setTeams((prev) =>
      prev.map((t) =>
        t.id === teamId ? { ...t, memberIds: t.memberIds.filter((id) => id !== personId) } : t
      )
    );
  }, []);

  const getFilteredPeople = useCallback(() => {
    if (!selectedTeamId) return people;
    const team = teams.find((t) => t.id === selectedTeamId);
    if (!team) return people;
    return people.filter((p) => team.memberIds.includes(p.id));
  }, [people, teams, selectedTeamId]);

  return (
    <TeamsContext.Provider
      value={{
        teams,
        selectedTeamId,
        setSelectedTeamId,
        addTeam,
        renameTeam,
        deleteTeam,
        addMemberToTeam,
        removeMemberFromTeam,
        getFilteredPeople,
      }}
    >
      {children}
    </TeamsContext.Provider>
  );
};

export const useTeams = () => {
  const ctx = useContext(TeamsContext);
  if (!ctx) throw new Error("useTeams must be used within TeamsProvider");
  return ctx;
};
