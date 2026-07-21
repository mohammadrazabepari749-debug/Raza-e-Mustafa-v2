import { Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getHabits } from "../../services/habits.service";
import HabitForm from "../../components/habits/HabitForm";
import HabitCard from "../../components/habits/HabitCard";
import habitBg from "../../assets/background/habits/habit.png";
function Habits() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["habits"],
    queryFn: getHabits,
  });

  if (isLoading) {
    return <p>Loading habits...</p>;
  }

  if (error) {
    return <p>Failed to load habits.</p>;
  }

  return (
    <div className="space-y-8">
      <section
  className="relative overflow-hidden rounded-3xl p-10 text-white shadow-2xl bg-cover bg-center"
  style={{
    backgroundImage: `url(${habitBg})`,
  }}
>
  <div className="absolute inset-0 bg-black/55" />

  <div className="relative z-10">
    <div className="flex items-center gap-4">
      <div className="rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
        <Flame className="h-10 w-10 text-orange-400" />
      </div>

      <div>
        <h1 className="text-5xl font-bold">
          Habits
        </h1>

        <p className="mt-2 text-lg text-gray-200">
          Build consistency. Small daily actions create big results.
        </p>
      </div>
    </div>
  </div>
</section><div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
  <div className="rounded-2xl bg-white p-5 shadow-sm border">
    <p className="text-sm text-gray-500">Total Habits</p>
    <h2 className="mt-2 text-3xl font-bold text-blue-600">
      {data?.data.length ?? 0}
    </h2>
  </div>

  <div className="rounded-2xl bg-white p-5 shadow-sm border">
    <p className="text-sm text-gray-500">Completed Today</p>
    <h2 className="mt-2 text-3xl font-bold text-green-600">
      {data?.data.filter((h) => h.completed).length ?? 0}
    </h2>
  </div>

  <div className="rounded-2xl bg-white p-5 shadow-sm border">
    <p className="text-sm text-gray-500">Pending</p>
    <h2 className="mt-2 text-3xl font-bold text-orange-600">
      {data?.data.filter((h) => !h.completed).length ?? 0}
    </h2>
  </div>

  <div className="rounded-2xl bg-white p-5 shadow-sm border">
    <p className="text-sm text-gray-500">Completion Rate</p>
    <h2 className="mt-2 text-3xl font-bold text-purple-600">
      {data?.data.length
        ? (
            (data.data.filter((h) => h.completed).length /
              data.data.length) *
            100
          ).toFixed(0)
        : 0}
      %
    </h2>
  </div>
</div>
      <HabitForm />

      <div className="space-y-5">
        {data?.data.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
          />
        ))}
      </div>
    </div>
  );
}

export default Habits;