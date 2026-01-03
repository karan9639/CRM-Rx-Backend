import { Router } from "express";
import { registerUser } from "../controllers/userControllers/registerUser.controller.js";
import { loginUser } from "../controllers/userControllers/loginUser.controller.js";
import { logoutUser } from "../controllers/userControllers/logoutUser.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../controllers/userControllers/refreshAccessToken.js";
import {
  avatarUpdate,
  profileUpdate,
} from "../controllers/userControllers/profileUpdate.js";
import { upload } from "../utils/multer.js";
import { getSingleUser } from "../controllers/userControllers/getSingleUser.js";
import { getAllUser } from "../controllers/userControllers/getAllUser.js";
import { forgotPassword } from "../controllers/userControllers/forgotPassword.js";
const router = Router();

//POST
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

//GET
router.route("/refresh-access-token").post(refreshAccessToken);

router.use(authentication);
router.route("/logout").post(logoutUser);

//PUT

router
  .route("/avatar-update/:userId")
  .post(upload.single("image"), avatarUpdate);

router.route("/profile-update/:userId").put(profileUpdate);
router.route("/get-single-user/:userId").get(getSingleUser);
router.route("/get-all-user").get(getAllUser);

router.route("/forgot-password").post(forgotPassword);
//PATCH

export default router;
