import { verses } from "../assets/quran/verse";

export function getDailyVerse() {
  const today = new Date();

  const dayNumber = Math.floor(
    today.getTime() / (1000 * 60 * 60 * 24)
  );

  return verses[dayNumber % verses.length];
}