import express from "express";
import cors from "cors";

import taskRoutes from "./modules/task/task.routes";
import habitRoutes from "./modules/habit/habit.routes";
import plannerRoutes from "./modules/planner/planner.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";
import namazRoutes from "./modules/namaz/namaz.routes";
import quranRoutes from "./modules/quran/quran.routes";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Raza-e-Mustafa Backend is Running!",
  });
});

// Routes
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/habits", habitRoutes);
app.use("/api/v1/planner", plannerRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/namaz", namazRoutes);
app.use("/api/v1/quran", quranRoutes);
export default app;