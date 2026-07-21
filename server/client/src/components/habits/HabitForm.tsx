import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { createHabit } from "../../services/habits.service";

type HabitFormData = {
  title: string;
  description: string;
  category: string;
};

function HabitForm() {
  const { register, handleSubmit, reset } =
    useForm<HabitFormData>({
      defaultValues: {
        category: "Learning",
      },
    });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createHabit,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["habits"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      reset({
        title: "",
        description: "",
        category: "Learning",
      });
    },
  });

  const onSubmit = (data: HabitFormData) => {
    mutation.mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mb-6 rounded-xl bg-white p-6 shadow"
    >
      <h2 className="mb-4 text-xl font-semibold">
        Add Habit
      </h2>

      <div className="mb-4">
        <input
          {...register("title", { required: true })}
          placeholder="Habit title"
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div className="mb-4">
        <textarea
          {...register("description")}
          placeholder="Description"
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div className="mb-4">
        <select
          {...register("category", { required: true })}
          className="w-full rounded-lg border p-3"
        >
          <option value="Learning">📚 Learning</option>
          <option value="Health">💪 Health</option>
          <option value="Fitness">🏃 Fitness</option>
          <option value="Deen">🕌 Deen</option>
          <option value="Productivity">⚡ Productivity</option>
          <option value="Personal">😊 Personal</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {mutation.isPending ? "Adding..." : "Add Habit"}
      </button>
    </form>
  );
}

export default HabitForm;