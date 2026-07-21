import quranRepository from "./quran.repository";
import { getStartOfToday } from "../../utils/date";

class QuranService {
  async createTodayQuran() {
    const today = getStartOfToday();

    const existing = await quranRepository.findToday(today);

    if (existing) {
      return existing;
    }

    return quranRepository.createToday(today);
  }

  async getTodayQuran() {
    const today = getStartOfToday();

    let quran = await quranRepository.findToday(today);

    if (!quran) {
      quran = await quranRepository.createToday(today);
    }

    return quran;
  }

  async updateTodayQuran(data: {
    pagesRead?: number;
    juz?: number;
    completed?: boolean;
  }) {
    const today = getStartOfToday();

    let quran = await quranRepository.findToday(today);

    if (!quran) {
      quran = await quranRepository.createToday(today);
    }

    return quranRepository.update(quran.id, {
      pagesRead: data.pagesRead,
      juz: data.juz,
      completed: data.completed,
    });
  }

  async getStatistics() {
    const records = await quranRepository.findAll();

    const daysTracked = records.length;

    const totalPages = records.reduce(
      (sum, record) => sum + record.pagesRead,
      0
    );

    const completedDays = records.filter(
      (record) => record.completed
    ).length;

    const completionRate =
      daysTracked === 0
        ? 0
        : Number(((completedDays / daysTracked) * 100).toFixed(2));

    return {
      daysTracked,
      totalPages,
      completedDays,
      completionRate,
    };
  }

  async getStreak() {
    const records = await quranRepository.findAll();

    let currentStreak = 0;

    for (const record of records) {
      if (record.completed) {
        currentStreak++;
      } else {
        break;
      }
    }

    return {
      currentStreak,
    };
  }
}

export default new QuranService();