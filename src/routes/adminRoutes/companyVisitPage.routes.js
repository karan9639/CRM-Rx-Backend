import { Router } from "express";
import { authentication } from "../../middlewares/auth.middleware.js";
import { allCompanyVisits } from "../../controllers/adminControllers/visitReportsPage/allCompanyVisits.controller.js";

const router = Router();

router.use(authentication);
router.route("/admin/all-companies-visits").get(allCompanyVisits);

export default router;