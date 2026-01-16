import { Router } from "express";
import { getAllSalesTeam } from "../../controllers/adminControllers/salesTeamPage/getAllSalesTeam.controller.js";
import { salesPersonVisitHistory } from "../../controllers/adminControllers/salesTeamPage/salesPersonVisitHistory.controller.js";
import { authentication } from "../../middlewares/auth.middleware.js";
import { searchSalesPerson } from "../../controllers/adminControllers/salesTeamPage/searchSalesPerson.controller.js";
const router = Router();

router.use(authentication);
router.route("/get-all-sales-team").get(getAllSalesTeam);
router.route("/admin/get-salesperson-visit-history/:salesPersonId").get(salesPersonVisitHistory);
router.route("/admin/search-sales-person").get(searchSalesPerson);

export default router;
