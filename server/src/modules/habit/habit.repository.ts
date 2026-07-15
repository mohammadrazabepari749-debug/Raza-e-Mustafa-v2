import prisma from "../../lib/prisma";

class HabitRepository {
  async create(data: {
    title: string;
    description?: string;
    category: string;
  }) {
    return prisma.habit.create({
      data,
    });
  }

  async findAll() {
    return prisma.habit.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        logs: true,
      },
    });
  }

  async findById(id: number) {
    return prisma.habit.findUnique({
      where: {
        id,
      },
      include: {
        logs: true,
      },
    });
  }

  async update(
    id: number,
    data: {
      title?: string;
      description?: string;
      category?: string;
      isActive?: boolean;
    }
  ) {
    return prisma.habit.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: number) {
    return prisma.habit.delete({
      where: {
        id,
      },
    });
  }

  async findTodayLog(habitId: number, date: Date) {
    return prisma.habitLog.findFirst({
      where: {
        habitId,
        date,
      },
    });
  }

  async createLog(habitId: number, date: Date) {
    return prisma.habitLog.create({
      data: {
        habitId,
        date,
        completed: true,
      },
    });
  }

  async getLogsByHabitId(habitId: number) {
    return prisma.habitLog.findMany({
      where: {
        habitId,
      },
      orderBy: {
        date: "desc",
      },
    });
  }

  async getLogsForMonth(
    habitId: number,
    startDate: Date,
    endDate: Date
  ) {
    return prisma.habitLog.findMany({
      where: {
        habitId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: {
        date: "asc",
      },
    });
  }

  async getCalendar(habitId: number) {
    return prisma.habitLog.findMany({
      where: {
        habitId,
      },
      select: {
        date: true,
        completed: true,
      },
      orderBy: {
        date: "asc",
      },
    });
  }
}

export default new HabitRepository();