import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const forgotPassword = asyncHandler(async (req, res) => {
  const { email, newPassword, confirmPassword } = req.body;
  if (!newPassword || !confirmPassword) {
    throw new apiError(404, "All fields are mandatory");
  }

  const foundUser = await User.findOne({email}).select("+password");

  if(!foundUser){
    throw new apiError(404, "User not found with this email")
  }

  if (newPassword !== confirmPassword) {
    throw new apiError(400, "Password doesn't match");
  }

  foundUser.password = newPassword;
  foundUser.save({validateBeforeSave: false});

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        { result },
        "Password reset Successfully"
      )
    );
});

export { forgotPassword };