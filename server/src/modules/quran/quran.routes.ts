import { Router } from "express";
import quranController from "./quran.controller";

const router = Router();

router.post("/today", quranController.createTodayQuran);
router.get("/today", quranController.getTodayQuran);
router.put("/today", quranController.updateTodayQuran);

router.get("/statistics", quranController.getStatistics);
router.get("/streak", quranController.getStreak);

export default router;