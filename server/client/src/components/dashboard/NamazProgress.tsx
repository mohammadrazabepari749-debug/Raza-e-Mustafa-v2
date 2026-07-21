import DashboardCard from "./DashboardCard";

interface NamazProgressProps {
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
}

function NamazProgress({
  fajr,
  dhuhr,
  asr,
  maghrib,
  isha,
}: NamazProgressProps) {
  const prayers = [
    { name: "Fajr", completed: fajr },
    { name: "Dhuhr", completed: dhuhr },
    { name: "Asr", completed: asr },
    { name: "Maghrib", completed: maghrib },
    { name: "Isha", completed: isha },
  ];

  const completedCount = prayers.filter(
    (prayer) => prayer.completed
  ).length;

  return (
    <DashboardCard title="🕌 Today's Namaz">
      <div className="space-y-3">
        {prayers.map((prayer) => (
          <div
            key={prayer.name}
            className="flex items-center justify-between"
          >
            <span>{prayer.name}</span>

            <span
              className={`font-semibold ${
                prayer.completed
                  ? "text-green-600"
                  : "text-orange-500"
              }`}
            >
              {prayer.completed
                ? "Completed"
                : "Pending"}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 h-3 w-full rounded-full bg-gray-200">
        <div
          className="h-3 rounded-full bg-green-600"
          style={{
            width: `${(completedCount / 5) * 100}%`,
          }}
        />
      </div>

      <p className="mt-3 font-semibold text-green-600">
        {completedCount} / 5 Prayers Completed
      </p>
    </DashboardCard>
  );
}

export default NamazProgress;