import { Router } from "express";
import { authentication } from "../middlewares/auth.middleware.js";
import { companyDetails } from "../controllers/companyControllers/companydetails.controller.js";
import { companyPerson } from "../controllers/companyControllers/companyPerson.controller.js";

const router = Router();

router.use(authentication);

// <-----------CompanyModel-------------------------->
router.route("/company-details").post(companyDetails);

// <----------CompanyPerson--------------------------->
router.route("/company-person-details").post(companyPerson);
export default router;