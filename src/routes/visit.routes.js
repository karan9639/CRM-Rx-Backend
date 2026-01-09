import { Router } from "express";
import { createVisitDetails } from "../controllers/companyVisitController/createVisitDetails.controller.js";
import { updateVisitedetail } from "../controllers/companyVisitController/updateVIsitdetail.controller.js";
import { getCompanyVisit } from "../controllers/companyVisitController/getCompanyVisit.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";
import { getAllCompanyVisits } from "../controllers/companyVisitController/getAllCompanyVisits.controller.js";
const router = Router();

router.use(authentication);
router.route("/create-visit-details").post(createVisitDetails);
router.route("/create-visit-details/:firstCompanyVisitId").post(createVisitDetails);
router.route("/get-company-visit/:companyVisitId").get(getCompanyVisit);
router.route('/get-all-company-visits').get(getAllCompanyVisits);
router.route("/update-visited-details/:companyVisitId").patch(updateVisitedetail);

export default router;
