import { Router } from "express";
import { authentication } from "../../middlewares/auth.middleware.js";
import { createCompanyProfile } from "../../salesControllers/companyControllers/createCompanyProfile.controller.js";
import { createCompanyPersonProfile } from "../../salesControllers/companyControllers/createCompanyPersonProfile.controller.js";
import { getAllCompaniesProfile } from "../../salesControllers/companyControllers/getAllCompanyProfile.controller.js";
import { getAllCompanyPersonProfile } from "../../salesControllers/companyControllers/getAllCompanyPersonProfile.controller.js";
import { updateCompanyProfile } from "../../salesControllers/companyVisitController/updateCompanyProfile.controller.js";
import { updateCompanyPersonProfile } from "../../salesControllers/companyControllers/updateCompanyPersonProfile.controller.js";
import { sendQuotationToClient } from "../../salesControllers/emailControllers/sendQuotationToClient.controller.js";
import { upload } from "../../utils/multer.js";
const router = Router();

router.use(authentication);

// <-----------------CompanyModel-------------------------->
router.route("/create-company-profile").post(createCompanyProfile);
router.route("/get-all-companies-profile").get(getAllCompaniesProfile);
router.route("/update-company-profile/:companyId").patch(updateCompanyProfile);
router.route("/send-quotation").patch(upload.single("quotations"), sendQuotationToClient);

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
