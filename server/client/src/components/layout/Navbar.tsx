import logo from "../../assets/logo/logo.png";
import {
  Bell,
  CalendarDays,
  Search,
} from "lucide-react";

function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4 shadow-sm">
      {/* Left Side */}
      <div className="flex items-center gap-6">
        {/* Logo + Website Name */}
        <div className="flex flex-col items-center">
          <img
            src={logo}
            alt="Raza-e-Mustafa Logo"
            className="h-14 w-14 object-contain"
          />

          <h1 className="mt-1 text-sm font-bold text-gray-800">
            Raza-e-Mustafa
          </h1>

          <p className="text-xs text-gray-500">
            Deen & Productivity
          </p>
        </div>

        {/* Greeting */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Assalamu Alaikum, Mohammad Raza 👋
          </h2>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={16} />
            <span>{today}</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-blue-500"
          />
        </div>

        <button className="rounded-xl border border-gray-200 p-3 transition hover:bg-gray-100">
          <Bell size={20} />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
          R
        </div>
      </div>
    </header>
  );
}

export default Navbar;