import prisma from "../../lib/prisma";

class NamazRepository {
  async createToday(date: Date) {
    return prisma.namaz.create({
      data: {
        date,
      },
    });
  }

  async findToday(date: Date) {
    return prisma.namaz.findUnique({
      where: {
        date,
      },
    });
  }

  async findById(id: number) {
    return prisma.namaz.findUnique({
      where: {
        id,
      },
    });
  }

  async update(
    id: number,
    data: {
      fajr?: boolean;
      dhuhr?: boolean;
      asr?: boolean;
      maghrib?: boolean;
      isha?: boolean;
    }
  ) {
    return prisma.namaz.update({
      where: {
        id,
      },
      data,
    });
  }

  async updatePrayer(
    id: number,
    prayer: "fajr" | "dhuhr" | "asr" | "maghrib" | "isha"
  ) {
    return prisma.namaz.update({
      where: {
        id,
      },
      data: {
        [prayer]: true,
      },
    });
  }

  async findAll() {
    return prisma.namaz.findMany({
      orderBy: {
        date: "desc",
      },
    });
  }
}

export default new NamazRepository();