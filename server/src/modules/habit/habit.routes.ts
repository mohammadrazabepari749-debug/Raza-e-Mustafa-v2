import { Router } from "express";
import habitController from "./habit.controller";

const router = Router();

// CRUD
router.post("/", habitController.createHabit);
router.get("/", habitController.getAllHabits);
router.get("/:id", habitController.getHabitById);
router.put("/:id", habitController.updateHabit);
router.delete("/:id", habitController.deleteHabit);

// Business Logic
router.post("/:id/check-in", habitController.checkInHabit);
router.get("/:id/streak", habitController.getCurrentStreak);
router.get("/:id/longest-streak", habitController.getLongestStreak);
router.get("/:id/monthly-stats", habitController.getMonthlyStats);
router.get("/:id/calendar", habitController.getCalendar);

export default router;