import { Router } from "express";
import { companyPage } from "../../controllers/adminControllers/companies/companyPage.controller.js";
import { totalQuotationsSent } from "../../controllers/salesControllers/quotationControllers/totalQuotationsSent.controller.js";
const router = Router();

router.route("/company-page").get(companyPage);
router.route("/quotations-with-countings").get(totalQuotationsSent);

export default router;
