import { BookOpen } from "lucide-react";
import { getDailyVerse } from "../../utils/getDailyVerse";

function DailyAyahCard() {
  const verse = getDailyVerse();

  return (
    <div className="rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-teal-50 p-8 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-emerald-100 p-3">
          <BookOpen className="h-6 w-6 text-emerald-700" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Daily Qur'an Ayah
          </h2>

          <p className="text-sm text-gray-500">
            Reflect on Allah's words today.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <p
          dir="rtl"
          className="text-right text-3xl leading-loose font-semibold text-emerald-900"
        >
          {verse.arabic}
        </p>

        <p className="mt-6 text-lg italic text-gray-700">
          "{verse.english}"
        </p>

        <p className="mt-4 font-semibold text-emerald-700">
          — Surah {verse.surah}
        </p>
      </div>
    </div>
  );
}

export default DailyAyahCard;