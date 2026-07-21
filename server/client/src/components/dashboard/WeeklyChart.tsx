import DashboardCard from "./DashboardCard";

function WeeklyChart() {
  const weeklyData = [
    { day: "Mon", value: 70 },
    { day: "Tue", value: 50 },
    { day: "Wed", value: 90 },
    { day: "Thu", value: 60 },
    { day: "Fri", value: 80 },
    { day: "Sat", value: 40 },
    { day: "Sun", value: 75 },
  ];

  return (
    <DashboardCard title="📈 Weekly Productivity">
      <div className="space-y-4">
        {weeklyData.map((item) => (
          <div
            key={item.day}
            className="flex items-center gap-4"
          >
            <span className="w-12 font-medium">
              {item.day}
            </span>

            <div className="h-4 flex-1 rounded-full bg-gray-200">
              <div
                className="h-4 rounded-full bg-blue-600"
                style={{
                  width: `${item.value}%`,
                }}
              />
            </div>

            <span className="w-10 text-right text-sm font-semibold">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

export default WeeklyChart;