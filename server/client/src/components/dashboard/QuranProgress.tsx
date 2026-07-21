import DashboardCard from "./DashboardCard";

interface QuranProgressProps {
  pagesRead: number;
  ayahsRead: number;
  minutesRead: number;
  goalCompleted: boolean;
}

function QuranProgress({
  pagesRead,
  ayahsRead,
  minutesRead,
  goalCompleted,
}: QuranProgressProps) {
  return (
    <DashboardCard title="📖 Today's Quran">
      <div className="space-y-3">
        <p>
          <strong>Pages Read:</strong> {pagesRead}
        </p>

        <p>
          <strong>Ayahs Read:</strong> {ayahsRead}
        </p>

        <p>
          <strong>Minutes Read:</strong> {minutesRead}
        </p>

        <p
          className={`font-semibold ${
            goalCompleted
              ? "text-green-600"
              : "text-orange-500"
          }`}
        >
          {goalCompleted
            ? "Goal Completed"
            : "Goal Pending"}
        </p>
      </div>
    </DashboardCard>
  );
}

export default QuranProgress;