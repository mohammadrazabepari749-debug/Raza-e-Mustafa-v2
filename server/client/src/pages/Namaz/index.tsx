import { useQuery } from "@tanstack/react-query";
import { MoonStar } from "lucide-react";

import { getTodayNamaz } from "../../services/namaz.service";
import NamazCard from "../../components/namaz/NamazCard";

import namazBg from "../../assets/background/namaz/namaz.png";

function Namaz() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["namaz"],
    queryFn: getTodayNamaz,
  });

  if (isLoading) {
    return <p>Loading Namaz...</p>;
  }

  if (error || !data) {
    return <p>Failed to load Namaz.</p>;
  }

  const namaz = data.data;

  const completedPrayers = [
    namaz.fajr,
    namaz.dhuhr,
    namaz.asr,
    namaz.maghrib,
    namaz.isha,
  ].filter(Boolean).length;

  return (
    <div className="space-y-8">
      <section
        className="relative overflow-hidden rounded-3xl bg-cover bg-center p-10 text-white shadow-2xl"
        style={{
          backgroundImage: `url(${namazBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
              <MoonStar className="h-10 w-10 text-yellow-300" />
            </div>

            <div>
              <h1 className="text-5xl font-bold">
                Today's Namaz
              </h1>

              <p className="mt-2 text-lg text-gray-200">
                Guard your prayers. Salah is the foundation of a believer's day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <NamazCard prayer="fajr" completed={namaz.fajr} />
        <NamazCard prayer="dhuhr" completed={namaz.dhuhr} />
        <NamazCard prayer="asr" completed={namaz.asr} />
        <NamazCard prayer="maghrib" completed={namaz.maghrib} />
        <NamazCard prayer="isha" completed={namaz.isha} />
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow">
        <h2 className="text-2xl font-bold">
          Today's Progress
        </h2>

        <p className="mt-3 text-lg">
          <span className="font-bold text-green-600">
            {completedPrayers}
          </span>{" "}
          / 5 Prayers Completed
        </p>
      </div>
    </div>
  );
}

export default Namaz;