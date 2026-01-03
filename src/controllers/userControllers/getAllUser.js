import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const getAllUser = asyncHandler(async (req, res) => {
  const user = await User.find();
  if (!user) {
    throw new apiError(404, "No user found");
  }
  return res
    .status(200)
    .json(new apiResponse(200, {user, totalUser: user.length}, "User fetched Successfully"));
});

export { getAllUser };
