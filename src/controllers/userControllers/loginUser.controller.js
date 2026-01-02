import { accessTokenOptions, refreshTokenOptions } from "../../constants.js";
// import {
//   generateAccessToken,
//   generateRefreshToken,
// } from "../../utils/generateTokens.js";
import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email) {
    throw new apiError(400, "Email is required");
  }

  if (!password) {
    throw new apiError(400, "Password is required");
  }

  const foundUser = await User.findOne({ email }).select("+password");

  if (!foundUser) {
    throw new apiError(404, "User with this email does not exists");
  }

  const isPasswordValid = await foundUser.isPasswordCorrect(password);

  if (!isPasswordValid) {
    throw new apiError(401, "Incorrect password");
  }

  // const refreshToken = await generateRefreshToken(foundUser._id);
  // const accessToken = await generateAccessToken(foundUser);

  const accessToken = await foundUser.generateAccessToken();
  const refreshToken = await foundUser.generateRefreshToken();

  foundUser.refreshToken = refreshToken;
  foundUser.save({ validateBeforeSave: false });

  return res
    .status(200)
    .cookie("accessToken", accessToken, accessTokenOptions)
    .cookie("refreshToken", refreshToken, refreshTokenOptions)
    .json(
      new apiResponse(200, { _id: foundUser._id }, "User Loggedin successfully")
    );
});

export { loginUser };
