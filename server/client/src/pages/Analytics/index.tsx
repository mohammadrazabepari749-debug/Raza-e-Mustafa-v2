import {
  CheckSquare,
  Flame,
  MoonStar,
  BookOpen,
} from "lucide-react";

import StatCard from "../../components/analytics/StatCard";

function Analytics() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 p-10 text-white shadow-2xl">
        <h1 className="text-4xl font-bold">
          📊 Analytics
        </h1>

        <p className="mt-2 text-lg text-blue-100">
          Understand your progress through detailed insights and statistics.
        </p>
      </section>

      {/* Statistics Cards */}
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value="18"
          icon={<CheckSquare size={28} />}
        />

        <StatCard
          title="Habit Streak"
          value="12 Days"
          icon={<Flame size={28} />}
        />

        <StatCard
          title="Namaz Completion"
          value="95%"
          icon={<MoonStar size={28} />}
        />

        <StatCard
          title="Quran Progress"
          value="20 Pages"
          icon={<BookOpen size={28} />}
        />
      </section>
    </div>
  );
}

export default Analytics;