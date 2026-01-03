import { isValidObjectId } from "mongoose";
import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";
import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../../utils/cloudinary.js";

const avatarUpdate = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!isValidObjectId(userId)) {
    throw new apiError(400, "UserId is not valid");
  }

  const localFilePath = req.file?.path;
  if (!localFilePath) {
    throw new apiError(404, "File Not found");
  }

  if (userId.toString() !== req.user?._id.toString()) {
    throw new apiError(403, "Authentication failed");
  }

  const user = await User.findById(userId);
  const publicId = user?.publicId;

  const response = await uploadOnCloudinary(localFilePath);
  if (!response) {
    throw new apiError(400, "Unable to upload image, please try again");
  }

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        { image: response.secure_url },
        "Avatar Image Updated Successfully"
      )
    );
});

const profileUpdate = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  if (!isValidObjectId(userId)) {
    throw new apiError(400, "UserId is not valid");
  }

  if (userId?.toString() !== req.user?._id.toString()) {
    throw new apiError(403, "Authentication failed");
  }

  const { fullname, location, number } = req.body;
  const user = await User.findById(userId);
  if (!user) {
    throw new apiError(404, "User doesn't exists");
  }

  if (fullname !== undefined) user.fullname = fullname;
  if (location !== undefined) user.location = location;
  if (number !== undefined) user.number = number;

  await user.save();
  return res
    .status(200)
    .json(new apiResponse(200, user, "Details Updated Successfully"));
});

export { avatarUpdate, profileUpdate };
