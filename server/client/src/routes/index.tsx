import { createBrowserRouter, Navigate } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import Dashboard from "../pages/Dashboard";
import Planner from "../pages/Planner";
import Habits from "../pages/Habits";
import Namaz from "../pages/Namaz";
import Quran from "../pages/Quran";
import DuroodSharif from "../pages/Durood Sharif";
import Analytics from "../pages/Analytics";
import Settings from "../pages/Settings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "planner",
        element: <Planner />,
      },
      {
        path: "habits",
        element: <Habits />,
      },
      {
        path: "namaz",
        element: <Namaz />,
      },
      {
        path: "quran",
        element: <Quran />,
      },
      {
        path: "durood-sharif",
        element: <DuroodSharif />,
      },
      {
        path: "analytics",
        element: <Analytics />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export default router;