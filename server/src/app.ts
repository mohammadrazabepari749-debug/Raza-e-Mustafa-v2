import express from "express";
import cors from "cors";

import taskRoutes from "./modules/task/task.routes";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Raza e Mustafa Backend is Running!",
  });
});

// Task Routes
app.use("/api/v1/tasks", taskRoutes);

export default app;