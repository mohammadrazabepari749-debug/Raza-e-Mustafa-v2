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
  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return <p>Loading dashboard...</p>;
  }

  if (error || !data) {
    return <p>Failed to load dashboard.</p>;
  }

  return (
    <div className="space-y-8">
  <Hero />

  <DailyAyahCard />

  <section>
        <h2 className="mb-6 text-3xl font-bold">
          Dashboard Overview
        </h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Today's Tasks"
            value={data.data.planner.today.length}
            icon={ClipboardList}
          />

          <StatCard
            title="Active Habits"
            value={data.data.habits.active}
            icon={Flame}
            color="text-green-600"
          />

          <StatCard
            title="Today's Completed Habits"
            value={data.data.habits.completedToday}
            icon={CheckCircle}
            color="text-orange-500"
          />

          <StatCard
            title="Completion Rate"
            value={`${data.data.statistics.completionRate}%`}
            icon={Target}
            color="text-purple-600"
          />
        </div>
      </section>

      <OverallProgress
        completionRate={data.data.statistics.completionRate}
      />
    </div>
  );
}

export default Dashboard;