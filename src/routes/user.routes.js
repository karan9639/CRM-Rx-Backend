import { Router } from "express";
import { registerUser } from "../controllers/userControllers/registerUser.controller.js";
import { loginUser } from "../controllers/userControllers/loginUser.controller.js";
import { logoutUser } from "../controllers/userControllers/logoutUser.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../controllers/userControllers/refreshAccessToken.controller.js";
import {
  avatarUpdate,
  profileUpdate,
} from "../controllers/userControllers/profileUpdate.controller.js";
import { upload } from "../utils/multer.js";
import { getSingleUser } from "../controllers/userControllers/getSingleUser.controller.js";
import { getAllUser } from "../controllers/userControllers/getAllUser.controller.js";
import { forgotPassword } from "../controllers/userControllers/forgotPassword.controller.js";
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
  .route("/avatar-update")
  .patch(upload.single("image"), avatarUpdate);

router.route("/profile-update/:userId").put(profileUpdate);
router.route("/get-single-user/:userId").get(getSingleUser);
router.route("/get-all-user").get(getAllUser);

router.route("/forgot-password").post(forgotPassword);
//PATCH

export default router;
