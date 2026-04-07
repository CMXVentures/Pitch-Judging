// Pre-loaded people data from the Cascade.xlsm file
// Each person has their full 34 CliftonStrengths theme ranking (1st = strongest)

export const INITIAL_PEOPLE = [
  {
    id: "1",
    firstName: "Jasmine",
    lastName: "Chen",
    email: "jasmine@cmx.ventures",
    dateAdded: "2025-08-12",
    themes: [
      "Empathy","Relator","Intellection","Individualization","Deliberative",
      "Adaptability","Developer","Input","Context","Connectedness",
      "Harmony","Responsibility","Strategic","Analytical","Discipline",
      "Futuristic","Belief","Learner","Restorative","Significance",
      "Communication","Positivity","Consistency","Focus","Ideation",
      "Arranger","Activator","Self-Assurance","Achiever","Command",
      "Includer","Woo","Competition","Maximizer"
    ],
  },
  {
    id: "2",
    firstName: "Giovanni",
    lastName: "Govert",
    email: "giogovert@gmail.com",
    dateAdded: "2021-02-07",
    themes: [
      "Maximizer","Futuristic","Adaptability","Ideation","Communication",
      "Positivity","Harmony","Focus","Arranger","Deliberative",
      "Empathy","Strategic","Connectedness","Individualization","Learner",
      "Achiever","Woo","Includer","Activator","Significance",
      "Intellection","Input","Developer","Self-Assurance","Relator",
      "Command","Competition","Belief","Responsibility","Context",
      "Analytical","Restorative","Discipline","Consistency"
    ],
  },
  {
    id: "3",
    firstName: "Theo",
    lastName: "Liang",
    email: "theodore.liang@gmail.com",
    dateAdded: "2021-11-02",
    themes: [
      "Restorative","Empathy","Connectedness","Adaptability","Individualization",
      "Input","Includer","Developer","Belief","Strategic",
      "Analytical","Intellection","Deliberative","Learner","Responsibility",
      "Command","Activator","Ideation","Communication","Discipline",
      "Competition","Woo","Context","Significance","Self-Assurance",
      "Positivity","Harmony","Arranger","Consistency","Achiever",
      "Maximizer","Futuristic","Focus","Relator"
    ],
  },
  {
    id: "4",
    firstName: "YJ",
    lastName: "Lin",
    email: "Yulejohn.lin@gmail.com",
    dateAdded: "2021-06-20",
    themes: [
      "Arranger","Activator","Ideation","Input","Achiever",
      "Competition","Maximizer","Futuristic","Strategic","Individualization",
      "Significance","Command","Includer","Communication","Learner",
      "Self-Assurance","Positivity","Belief","Focus","Connectedness",
      "Relator","Woo","Intellection","Adaptability","Developer",
      "Responsibility","Empathy","Context","Analytical","Discipline",
      "Restorative","Deliberative","Harmony","Consistency"
    ],
  },
  {
    id: "5",
    firstName: "Amy",
    lastName: "Pandit",
    email: "amy@cmx.ventures",
    dateAdded: "2024-03-21",
    themes: [
      "Connectedness","Belief","Learner","Intellection","Developer",
      "Empathy","Input","Achiever","Positivity","Arranger",
      "Discipline","Individualization","Consistency","Relator","Responsibility",
      "Harmony","Focus","Communication","Activator","Analytical",
      "Restorative","Self-Assurance","Maximizer","Futuristic","Significance",
      "Adaptability","Ideation","Includer","Woo","Competition",
      "Deliberative","Command","Strategic","Context"
    ],
  },
];

// Helper to get full name
export const getFullName = (person) => `${person.firstName} ${person.lastName}`;

// Helper to get initials
export const getInitials = (person) => `${person.firstName[0]}${person.lastName[0]}`;
