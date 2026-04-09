interface TeamBadgeProps {
  name: string;
}

export const TeamBadge = ({ name }: TeamBadgeProps) => (
  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
    {name}
  </span>
);
