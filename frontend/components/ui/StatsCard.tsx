interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

export default function StatsCard({ title, value, icon, color }: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 ${color}/10 rounded-xl`}>
          {icon}
        </div>
        <div className="text-3xl font-bold text-navy">{value}</div>
      </div>
      <h3 className="font-bold text-lg text-navy">{title}</h3>
    </div>
  );
}

