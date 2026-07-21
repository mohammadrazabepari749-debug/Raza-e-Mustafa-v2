import {
  CalendarDays,
  Sparkles,
  Target,
} from "lucide-react";

import heroImage from "../../assets/background/dashboard/hero.png";

function Hero() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section
  className="relative overflow-hidden rounded-3xl p-10 text-white shadow-2xl bg-cover bg-center"
  style={{
    backgroundImage: `url(${heroImage})`,
  }}
>
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <Sparkles size={30} />

          <h1 className="text-4xl font-bold">
            Assalamu Alaikum, Raza
          </h1>
        </div>

        <div className="mt-4 flex items-center gap-2 text-blue-100">
          <CalendarDays size={18} />

          <span>{today}</span>
        </div>

        <p className="mt-8 max-w-3xl text-lg italic leading-8 text-blue-100">
          “The most beloved deeds to Allah are those done
          consistently, even if they are small.”
        </p>

        <p className="mt-2 text-sm text-blue-200">
          — Sahih al-Bukhari
        </p>

        <div className="mt-10 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
          <div className="mb-5 flex items-center gap-2">
            <Target size={22} />

            <h2 className="text-2xl font-semibold">
              Today's Focus
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl bg-white/10 p-4">
              ✅ Complete today's planner tasks
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              🕌 Pray all five Salah
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              📖 Read Quran
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              🚫 Stay away from distractions
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;