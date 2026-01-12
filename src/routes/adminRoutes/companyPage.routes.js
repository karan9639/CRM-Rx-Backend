import { Router } from "express";
import { companyPage } from "../../adminControllers/companies/companyPage.controller.js";
const router = Router();

router.route("/company-page").get(companyPage);

export default router;
