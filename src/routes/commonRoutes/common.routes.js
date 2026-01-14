import { Router } from "express";
import { authentication } from "../../middlewares/auth.middleware.js";
import { getSpecificCompanysAllVisits } from "../../controllers/getSpecificCompanysAllVisits.controller.js";
import { search } from "../../controllers/adminControllers/visitReportsPage/search.controller.js";

const router = Router();

router.use(authentication)
router.route("/all-visits-of-company/:companyId").get(getSpecificCompanysAllVisits);

export default router;