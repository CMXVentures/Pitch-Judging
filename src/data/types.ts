export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  dateAdded: string;
  themes: string[];
}

export interface ThemeData {
  name: string;
  domain: string;
  descriptiveWords: string;
  shortDescription: string;
  roleIPlay: string;
  iAm: string;
  iWill: string;
  valueIBring: string;
  needsIHave: string;
  motivators: string;
  demotivators: string;
  metaphor: string;
  barrierLabel: string;
  bringNeedCombined: string;
  themeComparison1: string;
  themeComparison2: string;
  valueIBringDetailed: string;
  needsIHaveDetailed: string;
  fullDescription: string;
}

export interface DomainData {
  key: string;
  label: string;
  color: string;
  bg: string;
  description: string;
  contribution: string;
  mapStatement: string;
  themes: string[];
}

export type DomainKey = "Executing" | "Influencing" | "Relationship" | "Strategic";

export interface Team {
  id: string;
  name: string;
  memberIds: string[];
}
