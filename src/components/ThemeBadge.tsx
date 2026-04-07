import { getDomainColor, getDomain } from "@/data/domains";
import { getDomainStyle } from "@/utils/domainHelpers";

interface ThemeBadgeProps {
  theme: string;
  rank?: number;
  size?: "sm" | "md" | "lg";
  showRank?: boolean;
}

export const ThemeBadge = ({ theme, rank, size = "md", showRank = false }: ThemeBadgeProps) => {
  const domain = getDomain(theme);
  const style = getDomainStyle(domain);

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-sm px-3 py-1.5 font-medium",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeClasses[size]}`}
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {showRank && rank && (
        <span className="text-[10px] font-bold opacity-60">#{rank}</span>
      )}
      {theme}
    </span>
  );
};
