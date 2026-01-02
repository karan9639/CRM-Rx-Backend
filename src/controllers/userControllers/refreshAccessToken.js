import jwt, { decode } from "jsonwebtoken";

import {
  options,
  User,
  apiError,
  apiResponse,
  asyncHandler,
} from "../../controllers/allImports.js";

const refreshAccessToken = asyncHandler(async (req, res) => {
  const refreshTokenFromClient =
    req.cookies?.refreshToken || req.body?.refreshToken;

  if (!refreshTokenFromClient) {
    throw new apiError(409, "Cookie was not present in browser");
  }

  const decodedToken = jwt.verify(
    refreshTokenFromClient,
    process.env.REFRESH_TOKEN_SECRET
  );

  if (!decodedToken?._id) {
    throw new apiError(401, "Invalid refresh Token Payload");
  }

  const user = await User.findById(decodedToken._id).select("+refreshToken");

  if (!user) {
    throw new apiError(404, "User not found");
  }

  if (refreshTokenFromClient !== user?.refreshToken) {
    throw new apiError(401, "Invalid refresh token");
  }

  const accessToken = await user.generateAccessToken();
  const refreshToken = await user.generateRefreshToken();

  user.refreshToken = refreshToken;
  await user.save();

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse(200, {}, "accessToken Refreshed Successfully"));
});

export { refreshAccessToken };
