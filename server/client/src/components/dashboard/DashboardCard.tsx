import type { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  children: ReactNode;
}

function DashboardCard({
  title,
  children,
}: DashboardCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <h2 className="mb-5 text-2xl font-bold">
        {title}
      </h2>

      {children}
    </div>
  );
}

export default DashboardCard;