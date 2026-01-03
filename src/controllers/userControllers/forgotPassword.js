import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    throw new apiError(404, "User not found with this email");
  }

  const emailString = email.split("@")[0];
  const resetEmail = emailString[0]
    .toUpperCase()
    .concat("XXXX")
    .emailString[emailString.length - 1].concat("@gmail.com");

  console.log(splitEmail);

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        { resetEmail: resetEmail },
        "Password reset Successfully"
      )
    );
});

export { forgotPassword };