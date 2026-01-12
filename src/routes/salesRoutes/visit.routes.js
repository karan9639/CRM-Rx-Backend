import { Router } from "express";
import { createVisitDetails } from "../../salesControllers/companyVisitController/createVisitDetails.controller.js";
import { updateVisitedetail } from "../../salesControllers/companyVisitController/updateVIsitdetail.controller.js";
import { getCompanyVisit } from "../../salesControllers/companyVisitController/getCompanyVisit.controller.js";
import { authentication } from "../../middlewares/auth.middleware.js";
import { getAllCompanyVisits } from "../../salesControllers/companyVisitController/getAllCompanyVisits.controller.js";
const router = Router();

router.use(authentication);
router.route("/create-visit-details").post(createVisitDetails);
router.route("/create-visit-details/:firstCompanyVisitId").post(createVisitDetails);
router.route("/get-company-visit/:companyVisitId").get(getCompanyVisit);
router.route('/get-all-company-visits').get(getAllCompanyVisits);
router.route("/update-visited-details/:companyVisitId").patch(updateVisitedetail);

export default router;
