import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { User } from "../models/user.model.js";

const authentication = asyncHandler(async (req, _, next) => {
  const token =
    req.cookies?.accessToken ||
    req.header("Authorization").replace("Bearer ", "");

  if (!token) {
    throw new apiError(401, "Unauthorized access");
  }

  const decodedToken = await jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRET
  );

  if (!decodedToken) {
    throw new apiError(401, "Unauthorized access");
  }

  const userId = decodedToken?._id;

  const foundUser = await User.findById(userId);

  if (!foundUser) {
    throw new apiError(401, "Unauthorized access, please login again");
  }

  req.user = foundUser;
  return next();
});

export { authentication };
