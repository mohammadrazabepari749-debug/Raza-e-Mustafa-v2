import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string;
}

function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-blue-600",
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <Icon
          size={28}
          className={color}
        />
      </div>

      <h2 className={`mt-5 text-4xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}

export default StatCard;