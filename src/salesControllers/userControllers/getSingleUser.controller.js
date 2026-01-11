import { isValidObjectId } from "mongoose";
import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const getSingleUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  if (!isValidObjectId(userId)) {
    throw new apiError("Object Id is not valid");
  }
  const user = await User.findById({ _id: userId });
  if (!user) {
    throw new apiError(404, "User doesn't exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, user, "User fetched Successfully"));
});

export { getSingleUser };
