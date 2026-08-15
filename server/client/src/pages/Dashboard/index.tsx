import { useQuery } from "@tanstack/react-query";
import DailyAyahCard from "../../components/dashboard/DailyAyahCard";
import {
  CheckCircle,
  ClipboardList,
  Flame,
  Target,
} from "lucide-react";

import { getDashboard } from "../../services/dashboard.service";

import Hero from "../../components/dashboard/Hero";
import StatCard from "../../components/dashboard/StatCard";
import OverallProgress from "../../components/dashboard/OverallProgress";

function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-lg font-semibold text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  const plannerToday = data?.data?.planner?.today?.length ?? 0;
  const habitsActive = data?.data?.habits?.active ?? 0;
  const habitsCompleted = data?.data?.habits?.completedToday ?? 0;
  const completionRate = data?.data?.statistics?.completionRate ?? 0;

  return (
    <div className="space-y-8">
      <Hero />

      <DailyAyahCard />

      <section>
        <h2 className="mb-6 text-3xl font-bold text-gray-800">
          Dashboard Overview
        </h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Today's Tasks"
            value={plannerToday}
            icon={ClipboardList}
          />

          <StatCard
            title="Active Habits"
            value={habitsActive}
            icon={Flame}
            color="text-green-600"
          />

          <StatCard
            title="Today's Completed Habits"
            value={habitsCompleted}
            icon={CheckCircle}
            color="text-orange-500"
          />

          <StatCard
            title="Completion Rate"
            value={`${completionRate}%`}
            icon={Target}
            color="text-purple-600"
          />
        </div>
      </section>

      <OverallProgress completionRate={completionRate} />
    </div>
  );
}

export default Dashboard;