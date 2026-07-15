import prisma from "../../lib/prisma";

class PlannerRepository {
  async create(data: {
    title: string;
    description?: string;
    date: Date;
  }) {
    return prisma.planner.create({
      data,
    });
  }

  async findAll() {
    return prisma.planner.findMany({
      orderBy: {
        date: "asc",
      },
    });
  }

  async findById(id: number) {
    return prisma.planner.findUnique({
      where: {
        id,
      },
    });
  }

  async update(
    id: number,
    data: {
      title?: string;
      description?: string;
      date?: Date;
      completed?: boolean;
    }
  ) {
    return prisma.planner.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: number) {
    return prisma.planner.delete({
      where: {
        id,
      },
    });
  }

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

  async getTomorrowPlans(start: Date, end: Date) {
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

  async getOverduePlans(today: Date) {
    return prisma.planner.findMany({
      where: {
        date: {
          lt: today,
        },
        completed: false,
      },
      orderBy: {
        date: "asc",
      },
    });
  }
}

export default new PlannerRepository();