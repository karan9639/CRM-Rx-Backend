import { Router } from "express";
import { registerUser } from "../controllers/userControllers/registerUser.controller.js";
import { loginUser } from "../controllers/userControllers/loginUser.controller.js";
import { logoutUser } from "../controllers/userControllers/logoutUser.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../controllers/userControllers/refreshAccessToken.js";
const router = Router();

//POST
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

//GET
router.route("/refresh-access-token").get(refreshAccessToken);
router.use(authentication);
router.route("/logout").get(logoutUser);

//PUT

//PATCH

export default router;
