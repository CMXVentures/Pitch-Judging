import { createContext, useContext, useState, ReactNode } from "react";
import { INITIAL_PEOPLE } from "@/data/people";
import { Person } from "@/data/types";

interface PeopleContextType {
  people: Person[];
  addPerson: (person: Person) => void;
  updatePerson: (person: Person) => void;
  removePerson: (id: string) => void;
  selectedPersonId: string | null;
  setSelectedPersonId: (id: string | null) => void;
  selectedPerson: Person | null;
}

const PeopleContext = createContext<PeopleContextType | null>(null);

export const PeopleProvider = ({ children }: { children: ReactNode }) => {
  const [people, setPeople] = useState<Person[]>(INITIAL_PEOPLE as Person[]);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>("1");

  const addPerson = (person: Person) => setPeople((prev) => [...prev, person]);
  const updatePerson = (person: Person) => setPeople((prev) => prev.map((p) => p.id === person.id ? person : p));
  const removePerson = (id: string) => setPeople((prev) => prev.filter((p) => p.id !== id));
  const selectedPerson = people.find((p) => p.id === selectedPersonId) || null;

  return (
    <PeopleContext.Provider value={{ people, addPerson, updatePerson, removePerson, selectedPersonId, setSelectedPersonId, selectedPerson }}>
      {children}
    </PeopleContext.Provider>
  );
};

export const usePeople = () => {
  const ctx = useContext(PeopleContext);
  if (!ctx) throw new Error("usePeople must be used within PeopleProvider");
  return ctx;
};
