import dashboardRepository from "./dashboard.repository";

class DashboardService {
  private getTodayRange() {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    return { start, end };
  }

  private calculateCompletionRate(
    activeHabitsCount: number,
    completedHabitsToday: number
  ) {
    return activeHabitsCount === 0
      ? 0
      : Number(
          (
            (completedHabitsToday / activeHabitsCount) *
            100
          ).toFixed(2)
        );
  }

  async getDashboard() {
    const { start, end } = this.getTodayRange();

    const todayPlans = await dashboardRepository.getTodayPlans(start, end);

    const activeHabits = await dashboardRepository.getActiveHabits();

    const todayHabitLogs = await dashboardRepository.getTodayHabitLogs(
      start,
      end
    );

    const todayNamaz = await dashboardRepository.getTodayNamaz(start);

    const todayQuran = await dashboardRepository.getTodayQuran(start);

    const activeHabitsCount = activeHabits.length;
    const completedHabitsToday = todayHabitLogs.length;

    const completionRate = this.calculateCompletionRate(
      activeHabitsCount,
      completedHabitsToday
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

      namaz: {
        fajr: todayNamaz?.fajr ?? false,
        dhuhr: todayNamaz?.dhuhr ?? false,
        asr: todayNamaz?.asr ?? false,
        maghrib: todayNamaz?.maghrib ?? false,
        isha: todayNamaz?.isha ?? false,
      },

      quran: {
        pagesRead: todayQuran?.pagesRead ?? 0,
        juz: todayQuran?.juz ?? 1,
        completed: todayQuran?.completed ?? false,
      },

      statistics: {
        completionRate,
      },
    };
  }
}

export default new DashboardService();