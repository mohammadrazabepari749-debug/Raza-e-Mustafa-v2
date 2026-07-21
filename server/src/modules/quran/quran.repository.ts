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

  async update(
    id: number,
    data: {
      pagesRead?: number;
      juz?: number;
      completed?: boolean;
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