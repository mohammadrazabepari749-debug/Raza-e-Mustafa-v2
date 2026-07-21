import { useQuery } from "@tanstack/react-query";
import { getPlannerTasks } from "../../services/planner.service";
import PlannerForm from "../../components/planner/PlannerForm";
import PlannerCard from "../../components/planner/PlannerCard";
import plannerBg from "../../assets/background/planner/planner.png";

function Planner() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["planner"],
    queryFn: getPlannerTasks,
  });

  if (isLoading) {
    return <p>Loading planner...</p>;
  }

  if (error) {
    return <p>Failed to load planner.</p>;
  }

  return (
    <div className="space-y-8">
      <section
        className="relative overflow-hidden rounded-3xl p-10 text-white shadow-2xl bg-cover bg-center"
        style={{
          backgroundImage: `url(${plannerBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10">
          <h1 className="text-4xl font-bold">📅 Planner</h1>

          <p className="mt-2 text-lg text-gray-200">
            Plan today with intention. Small organized steps lead to big
            achievements.
          </p>
        </div>
      </section>

      <PlannerForm />

      <div className="space-y-4">
        {data?.data.map((task) => (
          <PlannerCard
            key={task.id}
            task={task}
          />
        ))}
      </div>
    </div>
  );
}

export default Planner;