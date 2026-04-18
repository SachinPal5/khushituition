'use client'

interface StatsCardProps {
  title: string;
  value: string;
  trend: string;
}

export function StatsCard({ title, value, trend }: StatsCardProps) {
  return (
    <div className="bg-card rounded-xl border p-6 space-y-3 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-xs font-medium text-green-600">{trend} from last week</p>
    </div>
  );
}

