import { useEffect, useState } from "react";

function DuroodSharif() {
  const DAILY_TARGET = 313;

  const today = new Date().toDateString();

const [count, setCount] = useState(() => {
  const savedCount = localStorage.getItem("durood-count");
  const savedDate = localStorage.getItem("durood-date");

  if (savedDate === today) {
    return savedCount ? Number(savedCount) : 0;
  }

  localStorage.setItem("durood-date", today);
  localStorage.setItem("durood-count", "0");

  return 0;
});
useEffect(() => {
  localStorage.setItem("durood-count", count.toString());
  localStorage.setItem("durood-date", today);
}, [count, today]);
  const progress = (count / DAILY_TARGET) * 100;

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="text-4xl font-bold text-emerald-700">
          📿 Durood Sharif
        </h1>

        <p className="mt-3 text-lg text-gray-600">
          Increase your love for our beloved Prophet Muhammad ﷺ by reciting
          Durood Sharif every day.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Today's Count</h2>

          <p className="mt-4 text-5xl font-bold text-emerald-600">
            {count}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Daily Target</h2>

          <p className="mt-4 text-5xl font-bold text-blue-600">
            {DAILY_TARGET}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Current Progress</h2>

          <p className="mt-4 text-5xl font-bold text-orange-500">
            {Math.floor(progress)}%
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 h-5 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

       <div className="flex justify-center gap-4">
  <button
    onClick={() => setCount(count + 1)}
    className="rounded-xl bg-emerald-600 px-10 py-4 text-xl font-bold text-white transition hover:bg-emerald-700"
  >
    📿 +1 Durood
  </button>

  <button
    onClick={() => {
      if (confirm("Reset today's Durood count?")) {
        setCount(0);
      }
    }}
    className="rounded-xl bg-red-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-red-700"
  >
    Reset
  </button>
</div>
      </div>
    </div>
  );
}

export default DuroodSharif;