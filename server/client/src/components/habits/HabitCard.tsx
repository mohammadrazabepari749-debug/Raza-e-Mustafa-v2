import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  completeHabit,
  deleteHabit,
} from "../../services/habits.service";
import type { Habit } from "../../types/habit";

interface HabitCardProps {
  habit: Habit;
}

function HabitCard({ habit }: HabitCardProps) {
  const queryClient = useQueryClient();

  const completeMutation = useMutation({
    mutationFn: () => completeHabit(habit.id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["habits"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteHabit(habit.id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["habits"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  const lastCompletedDate = habit.lastCompletedDate
    ? new Date(habit.lastCompletedDate).toLocaleDateString()
    : "Never";

  const lastCompletedTime = habit.lastCompletedTime
    ? new Date(habit.lastCompletedTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "--";

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900">
        {habit.title}
      </h2>

      <p className="mt-2 text-gray-600">
        {habit.description || "No description"}
      </p>

      <div className="mt-5 space-y-2 text-sm">
        <p className="font-semibold text-blue-600">
          🔥 Streak: {habit.streak} day{habit.streak !== 1 ? "s" : ""}
        </p>

        <p className="text-gray-700">
          📅 <span className="font-medium">Last Completed:</span>{" "}
          {lastCompletedDate}
        </p>

        <p className="text-gray-700">
          🕒 <span className="font-medium">Time:</span>{" "}
          {lastCompletedTime}
        </p>

        <p
          className={`font-semibold ${
            habit.completed
              ? "text-green-600"
              : "text-orange-500"
          }`}
        >
          {habit.completed
            ? "✅ Completed Today"
            : "⏳ Pending"}
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        {!habit.completed && (
          <button
            onClick={() => completeMutation.mutate()}
            disabled={completeMutation.isPending}
            className="rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            {completeMutation.isPending
              ? "Completing..."
              : "✓ Complete"}
          </button>
        )}

        <button
          onClick={() => deleteMutation.mutate()}
          disabled={deleteMutation.isPending}
          className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700 disabled:opacity-50"
        >
          {deleteMutation.isPending
            ? "Deleting..."
            : "🗑 Delete"}
        </button>
      </div>
    </div>
  );
}

export default HabitCard;