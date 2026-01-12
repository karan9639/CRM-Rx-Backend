import { Router } from "express";
import { todaysSchedule } from "../../controllers/salesControllers/Dashboard/TodaysSchedule.dashboard.controller.js";
import { authentication } from "../../middlewares/auth.middleware.js";
const router = Router();

router.use(authentication)
router.route("/today-schedule-dashboard").get(todaysSchedule);

export default router;
