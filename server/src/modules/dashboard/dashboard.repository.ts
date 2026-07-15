import prisma from "../../lib/prisma";

class DashboardRepository {
  async getTodayPlans(start: Date, end: Date) {
    return prisma.planner.findMany({
      where: {
        date: {
          gte: start,
          lte: end,
        },
      },
      orderBy: {
        date: "asc",
      },
    });
  }

  async getActiveHabits() {
    return prisma.habit.findMany({
      where: {
        isActive: true,
      },
      include: {
        logs: true,
      },
    });
  }

  async getTodayHabitLogs(start: Date, end: Date) {
    return prisma.habitLog.findMany({
      where: {
        date: {
          gte: start,
          lte: end,
        },
        completed: true,
      },
    });
  }
}

export default new DashboardRepository();