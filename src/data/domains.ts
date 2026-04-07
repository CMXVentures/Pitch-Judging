// CliftonStrengths Domain Configuration
// Colors based on official Gallup domain colors

export const DOMAINS = {
  Executing: {
    key: "Executing",
    label: "Executing",
    color: "#7B2D8E",
    bg: "#F3E8F9",
    description: "People with dominant Executing themes make things happen.",
    contribution: "These themes help people understand the details and know exactly How it should be done, then they see it through to completion.",
    mapStatement: "How can this theme enable you to get things done and make things happen?",
    themes: ["Achiever", "Arranger", "Belief", "Consistency", "Deliberative", "Discipline", "Focus", "Responsibility", "Restorative"],
  },
  Influencing: {
    key: "Influencing",
    label: "Influencing",
    color: "#E87722",
    bg: "#FFF0E0",
    description: "People with dominant Influencing themes take charge, speak up, and make sure others are heard.",
    contribution: "These themes help people take the What and provide the Why, giving motivation and energy to move forward.",
    mapStatement: "How can this theme affect the way you influence or persuade others?",
    themes: ["Activator", "Command", "Communication", "Competition", "Maximizer", "Self-Assurance", "Significance", "Woo"],
  },
  Relationship: {
    key: "Relationship",
    label: "Relationship Building",
    color: "#009FDA",
    bg: "#E0F4FF",
    description: "People with dominant Relationship Building themes build strong relationships that hold a team together and make it greater than the sum of its parts.",
    contribution: "These themes help people understand about the team members, Who to involve and Who is best for each task.",
    mapStatement: "How can this theme build or strengthen your relationships?",
    themes: ["Adaptability", "Connectedness", "Developer", "Empathy", "Harmony", "Includer", "Individualization", "Positivity", "Relator"],
  },
  Strategic: {
    key: "Strategic",
    label: "Strategic Thinking",
    color: "#00945D",
    bg: "#E0F5ED",
    description: "People with dominant Strategic Thinking themes absorb and analyze information that informs better decisions.",
    contribution: "These themes help people know the facts about What has happened, What is happening and What is the best way forward.",
    mapStatement: "How can this theme affect the way you think about and analyze information or situations?",
    themes: ["Analytical", "Context", "Futuristic", "Ideation", "Input", "Intellection", "Learner", "Strategic"],
  },
};

// Map each theme to its domain key
export const THEME_TO_DOMAIN = {};
Object.entries(DOMAINS).forEach(([domainKey, domain]) => {
  domain.themes.forEach((theme) => {
    THEME_TO_DOMAIN[theme] = domainKey;
  });
});

// Helper functions
export const getDomain = (themeName) => THEME_TO_DOMAIN[themeName] || "Strategic";
export const getDomainInfo = (themeName) => DOMAINS[getDomain(themeName)];
export const getDomainColor = (themeName) => getDomainInfo(themeName)?.color || "#666";
export const getDomainBg = (themeName) => getDomainInfo(themeName)?.bg || "#f5f5f5";
export const getDomainLabel = (themeName) => getDomainInfo(themeName)?.label || "";

export const ALL_THEME_NAMES = [
  "Achiever","Activator","Adaptability","Analytical","Arranger","Belief",
  "Command","Communication","Competition","Connectedness","Consistency","Context",
  "Deliberative","Developer","Discipline","Empathy","Focus","Futuristic",
  "Harmony","Ideation","Includer","Individualization","Input","Intellection",
  "Learner","Maximizer","Positivity","Relator","Responsibility","Restorative",
  "Self-Assurance","Significance","Strategic","Woo"
];
