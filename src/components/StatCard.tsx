import { Users, Star, Shield } from "lucide-react";

const stats = [
  { icon: Users, value: "2.4M+", label: "Active Users" },
  { icon: Star, value: "4.9★", label: "Average Rating" },
  { icon: Shield, value: "100%", label: "Secure" },
];

const StatCard = () => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5"
        >
          <stat.icon className="h-5 w-5 text-stat-icon" />
          <span className="text-xl font-bold text-foreground">{stat.value}</span>
          <span className="text-xs font-bold text-muted-foreground">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatCard;
