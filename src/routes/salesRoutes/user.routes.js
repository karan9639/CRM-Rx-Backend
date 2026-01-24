import { Router } from "express";
import { registerUser } from "../../controllers/salesControllers/userControllers/registerUser.controller.js";
import { loginUser } from "../../controllers/salesControllers/userControllers/loginUser.controller.js";
import { logoutUser } from "../../controllers/salesControllers/userControllers/logoutUser.controller.js";
import { authentication } from "../../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../../controllers/salesControllers/userControllers/refreshAccessToken.controller.js";
import {
  avatarUpdate,
  profileUpdate,
  removeAvatarPermanently,
} from "../../controllers/salesControllers/userControllers/profileUpdate.controller.js";
import { upload } from "../../utils/multer.js";
import { getSingleUser } from "../../controllers/salesControllers/userControllers/getSingleUser.controller.js";
import { getSalesTeam } from "../../controllers/salesControllers/userControllers/getSalesTeam.controller.js";
import { forgotPassword } from "../../controllers/salesControllers/userControllers/forgotPassword.controller.js";
import { getQuotationsOfSalesPerson } from "../../controllers/salesControllers/quotationControllers/getQuotationsOfSalesPerson.controller.js";
import { verifyOTP } from "../../controllers/salesControllers/userControllers/verifyOTP.controller.js";
import { sendOTP } from "../../controllers/salesControllers/userControllers/sendOTP.controller.js";
const router = Router();

//Unauthorised Routes
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/send-otp").post(sendOTP);
router.route("/verify-otp").post(verifyOTP);
router.route("/forgot-password").patch(forgotPassword);
//-----------------------------------------------Authorized Routes----------------------------------------------------------------

//Authentication Middleware
router.use(authentication);

//POST
router.route("/logout").post(logoutUser);

//GET
router.route("/get-salesteam").get(getSalesTeam);
router.route("/get-single-user/:userId").get(getSingleUser);
router.route("/get-sales-person-quotations").get(getQuotationsOfSalesPerson);

//PUT
router.route("/profile-update").put(profileUpdate);

//PATCH
router.route("/avatar-update").patch(upload.single("image"), avatarUpdate);
router.route("/refresh-access-token").patch(refreshAccessToken);


// delete
router.route('/remove-avatar-permanently').delete(removeAvatarPermanently);
export default router;
  