import { Router } from "express";
import { authentication } from "../middlewares/auth.middleware.js";
import { getAllCompaniesProfile } from "../controllers/companyControllers/getAllCompanyProfile.controller.js";
import { getAllCompanyPersonProfile } from "../controllers/companyControllers/getAllCompanyPersonProfile.controller.js";
import { createCompanyProfile } from "../controllers/companyControllers/createCompanyProfile.controller.js";
import { createCompanyPersonProfile } from "../controllers/companyControllers/createCompanyPersonProfile.controller.js";
import { updateCreatedCompanyProfile } from "../controllers/companyControllers/updateCreatedCompanyProfile.controller.js";
const router = Router();

router.use(authentication);

// <-----------------CompanyModel-------------------------->
router.route('/create-company-profile').post(createCompanyProfile)
router.route("/get-all-companies-profile").get(getAllCompaniesProfile);
router.route('/update-created-company-profile/:companyId').patch(updateCreatedCompanyProfile);

// <------------------CompanyPerson--------------------------->
router.route('/create-company-person-profile/:companyId').post(createCompanyPersonProfile);
router.route("/get-company-person-details").get(getAllCompanyPersonProfile);
export default router;
