import logo from "../../assets/logo/logo.png";
import { NavLink } from "react-router-dom";
import { Bell, CalendarDays, Search } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/" },
  { name: "Planner", path: "/planner" },
  { name: "Habits", path: "/habits" },
  { name: "Namaz", path: "/namaz" },
  { name: "Quran", path: "/quran" },
  { name: "📿 Durood Sharif", path: "/durood-sharif" },
  { name: "Analytics", path: "/analytics" },
  { name: "Settings", path: "/settings" },
];

function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Header */}
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left */}
        <div className="flex items-center gap-5">
          <div className="flex flex-col items-center">
            <img
              src={logo}
              alt="Logo"
              className="h-14 w-14 object-contain"
            />

            <h1 className="text-sm font-bold text-gray-800">
              Raza-e-Mustafa
            </h1>

            <p className="text-xs text-gray-500">
              Deen & Productivity
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Assalamu Alaikum, Mohammad Raza 👋
            </h2>

            <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={16} />
              <span>{today}</span>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="w-72 rounded-xl border border-gray-200 py-2 pl-10 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <button className="rounded-xl border border-gray-200 p-3 hover:bg-gray-100">
            <Bell size={20} />
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            R
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex items-center justify-center gap-2 border-t border-gray-200 px-6 py-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-lg px-4 py-2 font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;