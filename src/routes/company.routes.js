import { Router } from "express";
import { authentication } from "../middlewares/auth.middleware.js";
import { getAllCompaniesProfile } from "../controllers/companyControllers/getAllCompanyProfile.controller.js";
import { getAllCompanyPersonProfile } from "../controllers/companyControllers/getAllCompanyPersonProfile.controller.js";
import { createCompanyProfile } from "../controllers/companyControllers/createCompanyProfile.controller.js";
import { createCompanyPersonProfile } from "../controllers/companyControllers/createCompanyPersonProfile.controller.js";
import { updateCompanyProfile } from "../controllers/companyControllers/updateCompanyProfile.controller.js";
import { updateCompanyPersonProfile } from "../controllers/companyControllers/updateCompanyPersonProfile.controller.js";
import { searchCompanyProfile } from "../controllers/companyControllers/searchCompanyProfile.controller.js";
import { sendQuotationToClient } from "../controllers/emailControllers/sendQuotationToClient.controller.js";
import { upload } from "../utils/multer.js";
const router = Router();

router.use(authentication);

// <-----------------CompanyModel-------------------------->
router.route("/create-company-profile").post(createCompanyProfile);
router.route("/get-all-companies-profile").get(getAllCompaniesProfile);
router.route("/update-company-profile/:companyId").patch(updateCompanyProfile);
router.route("/search-company-profile").get(searchCompanyProfile);
router.route("/send-quotation/:companyId").patch(upload.single("quotations"), sendQuotationToClient);

// <------------------CompanyPerson--------------------------->
router
  .route("/create-company-person-profile/:companyId")
  .post(createCompanyPersonProfile);
router
  .route("/get-company-person-details/:companyId")
  .get(getAllCompanyPersonProfile);
router
  .route("/update-company-person-profile/:companyPersonId")
  .patch(updateCompanyPersonProfile);
export default router;
