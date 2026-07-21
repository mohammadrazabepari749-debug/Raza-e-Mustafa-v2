interface OverallProgressProps {
  completionRate: number;
}

function OverallProgress({
  completionRate,
}: OverallProgressProps) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference -
    (completionRate / 100) * circumference;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Overall Progress
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your progress for today
          </p>
        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {completionRate}%
        </span>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="relative h-36 w-36">
          <svg
            className="-rotate-90"
            width="144"
            height="144"
          >
            <circle
              cx="72"
              cy="72"
              r={radius}
              stroke="#E5E7EB"
              strokeWidth="10"
              fill="none"
            />

            <circle
              cx="72"
              cy="72"
              r={radius}
              stroke="#2563EB"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">
              {completionRate}%
            </span>

            <span className="text-xs text-gray-500">
              Completed
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-xs text-center text-sm text-gray-500">
          Keep working consistently. Every small improvement
          brings you closer to your goals.
        </p>
      </div>
    </div>
  );
}

export default OverallProgress;