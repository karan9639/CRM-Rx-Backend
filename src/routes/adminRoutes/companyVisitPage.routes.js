import { Router } from "express";
import { authentication } from "../../middlewares/auth.middleware.js";
import { allCompanyVisits } from "../../controllers/adminControllers/visitReportsPage/allCompanyVisits.controller.js";
import { search } from "../../controllers/adminControllers/visitReportsPage/search.controller.js";

const router = Router();

router.use(authentication);
router.route("/admin/all-companies-visits").get(allCompanyVisits);
router.route("/search").get(search);

export default router;