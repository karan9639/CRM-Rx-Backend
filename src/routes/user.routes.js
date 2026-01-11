import { Router } from "express";
import { registerUser } from "../controllers/userControllers/registerUser.controller.js";
import { loginUser } from "../controllers/userControllers/loginUser.controller.js";
import { logoutUser } from "../controllers/userControllers/logoutUser.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../controllers/userControllers/refreshAccessToken.controller.js";
import {
  avatarUpdate,
  profileUpdate,
  removeAvatarPermanently,
} from "../controllers/userControllers/profileUpdate.controller.js";
import { upload } from "../utils/multer.js";
import { getSingleUser } from "../controllers/userControllers/getSingleUser.controller.js";
import { getSalesTeam } from "../controllers/userControllers/getSalesTeam.controller.js";
import { forgotPassword } from "../controllers/userControllers/forgotPassword.controller.js";
const router = Router();

//Unauthorised Routes
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

//-----------------------------------------------Authorized Routes----------------------------------------------------------------

//Authentication Middleware
router.use(authentication);

//POST
router.route("/logout").post(logoutUser);

//GET
router.route("/get-salesteam").get(getSalesTeam);
router.route("/get-single-user/:userId").get(getSingleUser);

//PUT
router.route("/profile-update").put(profileUpdate);

//PATCH
router.route("/avatar-update").patch(upload.single("image"), avatarUpdate);
router.route("/refresh-access-token").patch(refreshAccessToken);
router.route("/forgot-password").patch(forgotPassword);


// delete
router.route('/remove-avatar-permanently').delete(removeAvatarPermanently);
export default router;
  