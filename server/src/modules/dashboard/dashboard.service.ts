import dashboardRepository from "./dashboard.repository";

class DashboardService {
  async getDashboard() {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const todayPlans = await dashboardRepository.getTodayPlans(start, end);

    const activeHabits = await dashboardRepository.getActiveHabits();

    const todayHabitLogs = await dashboardRepository.getTodayHabitLogs(
      start,
      end
    );

    const activeHabitsCount = activeHabits.length;

    const completedHabitsToday = todayHabitLogs.length;

    const completionRate =
      activeHabitsCount === 0
        ? 0
        : Number(
            (
              (completedHabitsToday / activeHabitsCount) *
              100
            ).toFixed(2)
          );

    return {
      today: start.toISOString().split("T")[0],

      planner: {
        today: todayPlans,
      },

      habits: {
        active: activeHabitsCount,
        completedToday: completedHabitsToday,
      },

      statistics: {
        completionRate,
      },
    };
  }
}

export default new DashboardService();