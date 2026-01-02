import {
  apiError,
  apiResponse,
  asyncHandler,
  options,
} from "../allImports.js";

const logoutUser = asyncHandler(async (req, res) => {
  const user = req.user;

  await user.updateOne(
    {
      $unset: {
        refreshToken: 1,
      },
    },
    { new: true }
  );

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new apiResponse(200, {}, "Logout Successfully"));
});

export { logoutUser };
