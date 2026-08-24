import { BarChart3, TrendingUp, Clock, Target } from "lucide-react";

interface StatsCardsProps {
  stats: {
    totalPrograms: number;
    totalPlatforms: number;
    newToday: number;
    updatedToday: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: "Total Programs",
      value: stats.totalPrograms.toLocaleString(),
      icon: BarChart3,
      color: "text-primary",
    },
    {
      label: "Platforms",
      value: stats.totalPlatforms.toString(),
      icon: Target,
      color: "text-blue-400",
    },
    {
      label: "New Today",
      value: stats.newToday.toString(),
      icon: TrendingUp,
      color: "text-emerald-400",
    },
    {
      label: "Updated Today",
      value: stats.updatedToday.toString(),
      icon: Clock,
      color: "text-orange-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => (
        <div key={card.label} className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">{card.label}</p>
              <p className="text-2xl font-bold text-slate-100">{card.value}</p>
            </div>
            <card.icon className={`h-8 w-8 ${card.color} opacity-80`} />
          </div>
        </div>
      ))}
    </div>
  );
}
