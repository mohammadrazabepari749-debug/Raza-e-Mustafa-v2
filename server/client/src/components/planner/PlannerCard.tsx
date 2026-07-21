import { CalendarDays, CheckCircle2, Clock3, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  completePlannerTask,
  deletePlannerTask,
} from "../../services/planner.service";
import type { PlannerTask } from "../../types/planner";

interface PlannerCardProps {
  task: PlannerTask;
}

function PlannerCard({ task }: PlannerCardProps) {
  const queryClient = useQueryClient();

  const completeMutation = useMutation({
    mutationFn: () => completePlannerTask(task.id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["planner"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deletePlannerTask(task.id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["planner"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-800">
            {task.title}
          </h2>

          {task.description && (
            <p className="mt-2 text-gray-500">
              {task.description}
            </p>
          )}
        </div>

        {task.completed ? (
          <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            <CheckCircle2 className="h-4 w-4" />
            Completed
          </span>
        ) : (
          <span className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
            <Clock3 className="h-4 w-4" />
            Pending
          </span>
        )}
      </div>

      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <CalendarDays className="h-4 w-4 text-blue-600" />
        {new Date(task.date).toLocaleDateString()}
      </div>

      <div className="flex justify-end gap-3">
        {!task.completed && (
          <button
            onClick={() => completeMutation.mutate()}
            disabled={completeMutation.isPending}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            {completeMutation.isPending
              ? "Completing..."
              : "Complete"}
          </button>
        )}

        <button
          onClick={() => deleteMutation.mutate()}
          disabled={deleteMutation.isPending}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
          {deleteMutation.isPending
            ? "Deleting..."
            : "Delete"}
        </button>
      </div>
    </div>
  );
}

export default PlannerCard;