import habitRepository from "./habit.repository";

class HabitService {
  async createHabit(data: {
    title: string;
    description?: string;
    category: string;
  }) {
    if (!data.title.trim()) {
      throw new Error("Habit title is required.");
    }

    if (!data.category.trim()) {
      throw new Error("Habit category is required.");
    }

    return habitRepository.create(data);
  }

  async getAllHabits() {
    const habits = await habitRepository.findAll();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return habits.map((habit) => {
      const completed = habit.logs.some((log) => {
        const logDate = new Date(log.date);
        logDate.setHours(0, 0, 0, 0);

        return (
          log.completed &&
          logDate.getTime() === today.getTime()
        );
      });

      let streak = 0;

const orderedLogs = [...habit.logs].sort(
  (a, b) =>
    new Date(b.date).getTime() -
    new Date(a.date).getTime()
);

for (const log of orderedLogs) {
  if (log.completed) {
    streak++;
  } else {
    break;
  }
}
      const lastCompletedLog = habit.logs.find(
  (log) => log.completed && log.completedAt
);

return {
  id: habit.id,
  title: habit.title,
  description: habit.description,
  completed,
  streak,

  lastCompletedDate: lastCompletedLog?.date ?? null,
  lastCompletedTime: lastCompletedLog?.completedAt ?? null,

  createdAt: habit.createdAt,
  updatedAt: habit.updatedAt,
};
    });
  }

  async getHabitById(id: number) {
    return habitRepository.findById(id);
  }

  async updateHabit(
    id: number,
    data: {
      title?: string;
      description?: string;
      category?: string;
      isActive?: boolean;
    }
  ) {
    const habit = await habitRepository.findById(id);

    if (!habit) {
      throw new Error("Habit not found.");
    }

    return habitRepository.update(id, data);
  }

  async deleteHabit(id: number) {
    const habit = await habitRepository.findById(id);

    if (!habit) {
      throw new Error("Habit not found.");
    }

    return habitRepository.delete(id);
  }

  async checkInHabit(id: number) {
  const habit = await habitRepository.findById(id);

  if (!habit) {
    throw new Error("Habit not found.");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return habitRepository.upsertTodayLog(id, today);
}

  async getCurrentStreak(id: number) {
    const habit = await habitRepository.findById(id);

    if (!habit) {
      throw new Error("Habit not found.");
    }

    const logs = await habitRepository.getLogsByHabitId(id);

    let streak = 0;

    for (const log of logs) {
      if (log.completed) {
        streak++;
      } else {
        break;
      }
    }

    return {
      currentStreak: streak,
    };
  }

  async getLongestStreak(id: number) {
    const habit = await habitRepository.findById(id);

    if (!habit) {
      throw new Error("Habit not found.");
    }

    const logs = await habitRepository.getLogsByHabitId(id);

    let current = 0;
    let longest = 0;

    const orderedLogs = [...logs].reverse();

    for (const log of orderedLogs) {
      if (log.completed) {
        current++;

        if (current > longest) {
          longest = current;
        }
      } else {
        current = 0;
      }
    }

    return {
      longestStreak: longest,
    };
  }

  async getMonthlyStats(id: number) {
    const habit = await habitRepository.findById(id);

    if (!habit) {
      throw new Error("Habit not found.");
    }

    const createdDate = new Date(habit.createdAt);
    const today = new Date();

    const startDate = new Date(createdDate);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(today);
    endDate.setHours(23, 59, 59, 999);

    const logs = await habitRepository.getLogsForMonth(
      id,
      startDate,
      endDate
    );

    const totalDays =
      Math.floor(
        (endDate.getTime() - startDate.getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    const completedDays = logs.filter(
      (log) => log.completed
    ).length;

    const missedDays = totalDays - completedDays;

    const completionRate =
      totalDays === 0
        ? 0
        : Number(
            ((completedDays / totalDays) * 100).toFixed(2)
          );

    return {
      totalDays,
      completedDays,
      missedDays,
      completionRate,
    };
  }

  async getCalendar(id: number) {
    const habit = await habitRepository.findById(id);

    if (!habit) {
      throw new Error("Habit not found.");
    }

    return habitRepository.getCalendar(id);
  }
}

export default new HabitService();