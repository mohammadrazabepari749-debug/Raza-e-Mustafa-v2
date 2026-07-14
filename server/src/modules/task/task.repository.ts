import prisma from "../../lib/prisma";

class TaskRepository {
  async create(data: {
    title: string;
    description?: string;
  }) {
    return prisma.task.create({
      data,
    });
  }

  async findAll() {
    return prisma.task.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: number) {
    return prisma.task.findUnique({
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
      completed?: boolean;
    }
  ) {
    return prisma.task.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: number) {
    return prisma.task.delete({
      where: {
        id,
      },
    });
  }
}

export default new TaskRepository();