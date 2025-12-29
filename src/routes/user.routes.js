import { Router } from "express";
import { registerUser } from "../controllers/userControllers/registerUser.controller.js";

const router = Router();

//POST
router.route("/register").post(registerUser);

//GET

//PUT

//PATCH

export default router;