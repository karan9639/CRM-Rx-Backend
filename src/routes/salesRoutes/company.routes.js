import { Router } from "express";
import { authentication } from "../../middlewares/auth.middleware.js";
import { createCompanyProfile } from "../../controllers/salesControllers/companyControllers/createCompanyProfile.controller.js";
import { createCompanyPersonProfile } from "../../controllers/salesControllers/companyControllers/createCompanyPersonProfile.controller.js";
import { getAllCompaniesProfile } from "../../controllers/salesControllers/companyControllers/getAllCompanyProfile.controller.js";
import { getAllCompanyPersonProfile } from "../../controllers/salesControllers/companyControllers/getAllCompanyPersonProfile.controller.js";
import { updateCompanyProfile } from "../../controllers/salesControllers/companyVisitController/updateCompanyProfile.controller.js";
import { updateCompanyPersonProfile } from "../../controllers/salesControllers/companyControllers/updateCompanyPersonProfile.controller.js";
import { sendQuotationToClient } from "../../controllers/salesControllers/quotationControllers/sendQuotationToClient.controller.js";
import { upload } from "../../utils/multer.js";
import { deleteCompanyPerson } from "../../controllers/salesControllers/companyControllers/deleteCompanyPerson.controller.js";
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
  .route("/get-all-company-persons/:companyId")
  .get(getAllCompanyPersonProfile);
router
  .route("/update-company-person-profile/:companyPersonId")
  .patch(updateCompanyPersonProfile);

router
  .route("/delete-company-person/:companyPersonId")
  .delete(deleteCompanyPerson);  

export default router;
