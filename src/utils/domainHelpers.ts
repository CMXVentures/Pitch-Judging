import { DomainKey } from "@/data/types";

export const DOMAIN_CSS: Record<string, { color: string; bg: string; cssClass: string; bgClass: string; lightBgClass: string }> = {
  Executing: { color: "#7B2D8E", bg: "#F3E8F9", cssClass: "domain-executing", bgClass: "domain-bg-executing", lightBgClass: "domain-bg-executing-light" },
  Influencing: { color: "#E87722", bg: "#FFF0E0", cssClass: "domain-influencing", bgClass: "domain-bg-influencing", lightBgClass: "domain-bg-influencing-light" },
  Relationship: { color: "#009FDA", bg: "#E0F4FF", cssClass: "domain-relationship", bgClass: "domain-bg-relationship", lightBgClass: "domain-bg-relationship-light" },
  Strategic: { color: "#00945D", bg: "#E0F5ED", cssClass: "domain-strategic", bgClass: "domain-bg-strategic", lightBgClass: "domain-bg-strategic-light" },
};

export const getDomainStyle = (domain: string) => DOMAIN_CSS[domain] || DOMAIN_CSS.Strategic;

export const getThemeTier = (rank: number): "dominant" | "supporting" | "contributing" | "lesser" => {
  if (rank <= 5) return "dominant";
  if (rank <= 10) return "supporting";
  if (rank <= 29) return "contributing";
  return "lesser";
};

export const DOMAIN_ORDER: DomainKey[] = ["Executing", "Influencing", "Relationship", "Strategic"];
