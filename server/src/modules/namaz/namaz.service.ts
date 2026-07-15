import namazRepository from "./namaz.repository";
import { Prayer } from "../../constants/prayers";
import { getStartOfToday } from "../../utils/date";

class NamazService {
  async createTodayNamaz() {
    const today = getStartOfToday();

    const existing = await namazRepository.findToday(today);

    if (existing) {
      return existing;
    }

    return namazRepository.createToday(today);
  }

  async getTodayNamaz() {
    const today = getStartOfToday();

    let namaz = await namazRepository.findToday(today);

    if (!namaz) {
      namaz = await namazRepository.createToday(today);
    }

    return namaz;
  }

  async markPrayer(prayer: Prayer) {
    const today = getStartOfToday();

    let namaz = await namazRepository.findToday(today);

    if (!namaz) {
      namaz = await namazRepository.createToday(today);
    }

    return namazRepository.updatePrayer(namaz.id, prayer);
  }

  async getStatistics() {
    const records = await namazRepository.findAll();

    const daysTracked = records.length;
    const totalPrayers = daysTracked * 5;

    let completedPrayers = 0;

    for (const record of records) {
      if (record.fajr) completedPrayers++;
      if (record.dhuhr) completedPrayers++;
      if (record.asr) completedPrayers++;
      if (record.maghrib) completedPrayers++;
      if (record.isha) completedPrayers++;
    }

    const completionRate =
      totalPrayers === 0
        ? 0
        : Number(((completedPrayers / totalPrayers) * 100).toFixed(2));

    return {
      daysTracked,
      totalPrayers,
      completedPrayers,
      completionRate,
    };
  }

  async getStreak() {
    const records = await namazRepository.findAll();

    let currentStreak = 0;

    for (const record of records) {
      const completedAllPrayers =
        record.fajr &&
        record.dhuhr &&
        record.asr &&
        record.maghrib &&
        record.isha;

      if (completedAllPrayers) {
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

export default new NamazService();