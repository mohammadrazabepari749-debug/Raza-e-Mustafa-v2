import logo from "../../assets/logo/logo.png";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Flame,
  MoonStar,
  BookOpen,
  ChartColumn,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Planner",
    path: "/planner",
    icon: CalendarDays,
  },
  {
    name: "Habits",
    path: "/habits",
    icon: Flame,
  },
  {
    name: "Namaz",
    path: "/namaz",
    icon: MoonStar,
  },
  {
    name: "Quran",
    path: "/quran",
    icon: BookOpen,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartColumn,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function Sidebar() {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-gray-200 bg-white shadow-xl">
      <div className="flex flex-col items-center border-b border-gray-200 p-8">
        <img
          src={logo}
          alt="Raza-e-Mustafa Logo"
          className="h-20 w-auto object-contain"
        />

        <h1 className="mt-4 text-xl font-bold text-gray-800">
          Raza-e-Mustafa
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Deen & Productivity
        </p>
      </div>

      <nav className="flex-1 space-y-3 p-5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-xl px-4 py-3 font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <Icon
                size={22}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 p-5">
        <p className="text-center text-xs text-gray-400">
          Raza-e-Mustafa v1.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;