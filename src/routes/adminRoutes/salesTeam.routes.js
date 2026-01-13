import { Router } from "express";
import { getAllSalesTeam } from "../../controllers/adminControllers/salesTeamPage/getAllSalesTeam.controller.js";
import { salesPersonVisitHistory } from "../../controllers/adminControllers/salesTeamPage/salesPersonVisitHistory.controller.js";
import { authentication } from "../../middlewares/auth.middleware.js";
const router = Router();

router.use(authentication);
router.route("/get-all-sales-team").get(getAllSalesTeam);
router.route("/get-salesperson-visit-history/:salesPersonId").get(salesPersonVisitHistory);

export default router;
