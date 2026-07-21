import { useQuery } from "@tanstack/react-query";
import { BookOpen } from "lucide-react";

import { getTodayQuran } from "../../services/quran.service";

import QuranForm from "../../components/quran/QuranForm";
import QuranCard from "../../components/quran/QuranCard";

import quranBg from "../../assets/background/quran/quran.png";

function Quran() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["quran"],
    queryFn: getTodayQuran,
  });

  if (isLoading) {
    return <p>Loading Quran...</p>;
  }

  if (error || !data) {
    return <p>Failed to load Quran.</p>;
  }

  return (
    <div className="space-y-8">
      <section
        className="relative overflow-hidden rounded-3xl bg-cover bg-center p-10 text-white shadow-2xl"
        style={{
          backgroundImage: `url(${quranBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
              <BookOpen className="h-10 w-10 text-green-300" />
            </div>

            <div>
              <h1 className="text-5xl font-bold">
                Quran Tracker
              </h1>

              <p className="mt-2 text-lg text-gray-200">
                Read, reflect, and strengthen your connection with the Quran every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <QuranForm />

      <QuranCard
        pagesRead={data.data.pagesRead}
        juz={data.data.juz}
        completed={data.data.completed}
      />
    </div>
  );
}

export default Quran;