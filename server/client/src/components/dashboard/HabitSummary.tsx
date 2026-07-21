import DashboardCard from "./DashboardCard";

interface HabitSummaryProps {
  active: number;
  completedToday: number;
}

function HabitSummary({
  active,
  completedToday,
}: HabitSummaryProps) {
  const pending = active - completedToday;

  return (
    <DashboardCard title="🔥 Habit Summary">
      <div className="space-y-4">
        <div className="flex justify-between">
          <span>Active Habits</span>

          <span className="font-semibold text-blue-600">
            {active}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Completed Today</span>

          <span className="font-semibold text-green-600">
            {completedToday}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Pending</span>

          <span className="font-semibold text-orange-500">
            {pending}
          </span>
        </div>
      </div>

      <div className="mt-6 h-3 w-full rounded-full bg-gray-200">
        <div
          className="h-3 rounded-full bg-green-600"
          style={{
            width:
              active === 0
                ? "0%"
                : `${(completedToday / active) * 100}%`,
          }}
        />
      </div>
    </DashboardCard>
  );
}

export default HabitSummary;