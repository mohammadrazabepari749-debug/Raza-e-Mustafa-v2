import { CheckCircle2, Clock3, ListTodo } from "lucide-react";
import DashboardCard from "./DashboardCard";

interface PlannerTask {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
}

interface TodayPlannerProps {
  tasks: PlannerTask[];
}

function TodayPlanner({ tasks }: TodayPlannerProps) {
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <DashboardCard title="Today's Planner">
      <div className="mb-6 flex items-center justify-between rounded-xl bg-gray-50 p-4">
        <div>
          <p className="text-sm text-gray-500">
            Today's Progress
          </p>

          <h3 className="mt-1 text-2xl font-bold text-gray-800">
            {completedTasks} / {tasks.length}
          </h3>
        </div>

        <div className="rounded-full bg-blue-100 p-3">
          <ListTodo className="h-7 w-7 text-blue-600" />
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 py-10 text-center">
          <ListTodo className="mx-auto mb-3 h-10 w-10 text-gray-400" />

          <h3 className="text-lg font-semibold text-gray-700">
            No Tasks Yet
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Plan your day by adding your first task.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-gray-200 p-4 transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {task.title}
                  </h3>

                  {task.description && (
                    <p className="mt-2 text-sm text-gray-500">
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
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  );
}

export default TodayPlanner;