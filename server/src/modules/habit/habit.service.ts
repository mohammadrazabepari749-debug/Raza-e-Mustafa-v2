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
    return habitRepository.findAll();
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

    const existingLog = await habitRepository.findTodayLog(id, today);

    if (existingLog) {
      throw new Error("Habit already checked in today.");
    }

    return habitRepository.createLog(id, today);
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

    // Process from oldest to newest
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
}

export default new HabitService();