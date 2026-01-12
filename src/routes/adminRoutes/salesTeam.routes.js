import { Router } from "express";
import { getAllSalesTeam } from "../../adminControllers/salesTeamPage/getAllSalesTeam.controller.js";
const router = Router();

router.route("/get-all-sales-team").get(getAllSalesTeam);

export default router;
