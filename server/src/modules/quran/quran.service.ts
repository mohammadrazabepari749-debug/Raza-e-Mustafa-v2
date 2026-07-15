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
    ayahsRead?: number;
    minutesRead?: number;
    goalCompleted?: boolean;
  }) {
    const today = getStartOfToday();

    let quran = await quranRepository.findToday(today);

    if (!quran) {
      quran = await quranRepository.createToday(today);
    }

    return quranRepository.update(quran.id, data);
  }

  async getStatistics() {
    const records = await quranRepository.findAll();

    const daysTracked = records.length;

    let pagesRead = 0;
    let ayahsRead = 0;
    let minutesRead = 0;
    let completedGoals = 0;

    for (const record of records) {
      pagesRead += record.pagesRead;
      ayahsRead += record.ayahsRead;
      minutesRead += record.minutesRead;

      if (record.goalCompleted) {
        completedGoals++;
      }
    }

    const goalCompletionRate =
      daysTracked === 0
        ? 0
        : Number(((completedGoals / daysTracked) * 100).toFixed(2));

    return {
      daysTracked,
      pagesRead,
      ayahsRead,
      minutesRead,
      goalCompletionRate,
    };
  }
}

export default new QuranService();