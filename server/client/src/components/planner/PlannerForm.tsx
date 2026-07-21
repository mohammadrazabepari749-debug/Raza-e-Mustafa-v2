import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, FileText, Plus, Type } from "lucide-react";
import { useForm } from "react-hook-form";
import { createPlannerTask } from "../../services/planner.service";

type PlannerFormData = {
  title: string;
  description: string;
  date: string;
};

function PlannerForm() {
  const { register, handleSubmit, reset } =
    useForm<PlannerFormData>();

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPlannerTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["planner"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      reset();
    },
  });

  const onSubmit = (data: PlannerFormData) => {
    mutation.mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mb-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <h2 className="mb-6 text-3xl font-bold text-gray-800">
        Add Planner Task
      </h2>

      <div className="space-y-5">
        <div className="relative">
          <Type className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            {...register("title", { required: true })}
            placeholder="Task title"
            className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="relative">
          <FileText className="absolute left-4 top-5 h-5 w-5 text-gray-400" />

          <textarea
            {...register("description")}
            rows={4}
            placeholder="Task description"
            className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="relative">
          <CalendarDays className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            type="date"
            {...register("date", { required: true })}
            className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          <Plus className="h-5 w-5" />

          {mutation.isPending
            ? "Adding Task..."
            : "Add Task"}
        </button>
      </div>
    </form>
  );
}

export default PlannerForm;