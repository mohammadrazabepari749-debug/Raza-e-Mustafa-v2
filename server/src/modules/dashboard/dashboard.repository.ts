import prisma from "../../lib/prisma";

class DashboardRepository {
  // -----------------------------
  // TODAY
  // -----------------------------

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

  async getTodayNamaz(date: Date) {
    return prisma.namaz.findUnique({
      where: {
        date,
      },
    });
  }

  async getTodayQuran(date: Date) {
    return prisma.quran.findUnique({
      where: {
        date,
      },
    });
  }

  // -----------------------------
  // WEEKLY ANALYTICS
  // -----------------------------

  async getWeeklyPlans(start: Date, end: Date) {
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

  async getWeeklyHabitLogs(start: Date, end: Date) {
    return prisma.habitLog.findMany({
      where: {
        date: {
          gte: start,
          lte: end,
        },
        completed: true,
      },
      orderBy: {
        date: "asc",
      },
    });
  }

  async getWeeklyNamaz(start: Date, end: Date) {
    return prisma.namaz.findMany({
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

  async getWeeklyQuran(start: Date, end: Date) {
    return prisma.quran.findMany({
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
}

export default new DashboardRepository();