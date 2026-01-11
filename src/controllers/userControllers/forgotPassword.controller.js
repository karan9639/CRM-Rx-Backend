import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const forgotPassword = asyncHandler(async (req, res) => {
  // const { email } = req.body;
  // const user = await User.findOne({ email });
  // if (!user) {
  //   throw new apiError(404, "User not found with this email");
  // }

  // const emailString = email.split("@")[0];
  // const resetEmail = emailString[0]
  //   .toUpperCase()
  //   .concat("XXXX")
  //   .emailString[emailString.length - 1].concat("@gmail.com");

  // console.log(splitEmail);

  const { newPassword, confirmPassword } = req.body;
  if (!newPassword || !confirmPassword) {
    throw new apiError(404, "All fields are mandatory");
  }

  if (newPassword !== confirmPassword) {
    throw new apiError(400, "Password doesn't match");
  }

  const user = await User.findOne({ _id: req.user?._id }).select("+password");

  const result = await user.updateOne(
    { $set: { password: user.password } },
    { new: true, runValidators: true }
  ).select("+password")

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