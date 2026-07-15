import namazRepository from "./namaz.repository";

type Prayer = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";

class NamazService {
  async createTodayNamaz() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await namazRepository.findToday(today);

    if (existing) {
      return existing;
    }

    return namazRepository.createToday(today);
  }

  async getTodayNamaz() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let namaz = await namazRepository.findToday(today);

    if (!namaz) {
      namaz = await namazRepository.createToday(today);
    }

    return namaz;
  }

  async markPrayer(prayer: Prayer) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let namaz = await namazRepository.findToday(today);

    if (!namaz) {
      namaz = await namazRepository.createToday(today);
    }

    return namazRepository.updatePrayer(namaz.id, prayer);
  }
}

export default new NamazService();