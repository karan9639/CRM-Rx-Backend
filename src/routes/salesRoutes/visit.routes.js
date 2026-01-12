import { Router } from "express";
import { createVisitDetails } from "../../controllers/salesControllers/companyVisitController/createVisitDetails.controller.js";
import { updateVisitedetail } from "../../controllers/salesControllers/companyVisitController/updateVIsitdetail.controller.js";
import { getCompanyVisit } from "../../controllers/salesControllers/companyVisitController/getCompanyVisit.controller.js";
import { authentication } from "../../middlewares/auth.middleware.js";
import { getAllCompanyVisits } from "../../controllers/salesControllers/companyVisitController/getAllCompanyVisits.controller.js";
import { searchOrFilterCompanyVisits } from "../../controllers/salesControllers/companyVisitController/searchOrFilterCompanyVisits.controller.js";
const router = Router();

router.use(authentication);
router.route("/create-visit-details").post(createVisitDetails);
router.route("/create-visit-details/:firstCompanyVisitId").post(createVisitDetails);
router.route("/get-company-visit/:companyVisitId").get(getCompanyVisit);
router.route('/get-all-company-visits').get(getAllCompanyVisits);
router.route("/update-visited-details/:companyVisitId").patch(updateVisitedetail);

router.route("/search-company-visits").get(searchOrFilterCompanyVisits)

export default router;
