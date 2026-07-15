import prisma from "../../lib/prisma";

class QuranRepository {
  async createToday(date: Date) {
    return prisma.quran.create({
      data: {
        date,
      },
    });
  }

  async findToday(date: Date) {
    return prisma.quran.findUnique({
      where: {
        date,
      },
    });
  }

  async findById(id: number) {
    return prisma.quran.findUnique({
      where: {
        id,
      },
    });
  }

  async update(
    id: number,
    data: {
      pagesRead?: number;
      ayahsRead?: number;
      minutesRead?: number;
      goalCompleted?: boolean;
    }
  ) {
    return prisma.quran.update({
      where: {
        id,
      },
      data,
    });
  }

  async findAll() {
    return prisma.quran.findMany({
      orderBy: {
        date: "desc",
      },
    });
  }
}

export default new QuranRepository();