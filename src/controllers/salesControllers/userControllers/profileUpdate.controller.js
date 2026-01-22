import mongoose, { isValidObjectId } from "mongoose";
import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";
import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../../../utils/cloudinary.js";

// <----------------avatarUpdate--------------------->

const avatarUpdate = asyncHandler(async (req, res) => {
  const localFilePath = req.file?.path;
  if (!localFilePath) {
    throw new apiError(404, "File Not found");
  }

  const user = await User.findById({ _id: req.user?._id });
  if (!user) {
    throw new apiError(404, "User doesn't exist");
  }
  const previousStoredPublicId = user.publicId;

  const response = await uploadOnCloudinary(localFilePath);
  if (!response) {
    throw new apiError(400, "Unable to upload image, please try again");
  }
  const { secure_url, public_id } = response;

  await User.findOneAndUpdate(
    { _id: req.user?._id },
    {
      image: secure_url,
      publicId: public_id,
    },
    { new: true }
  );

  await deleteFromCloudinary(previousStoredPublicId);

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

// <---------------removeAvatarPermanently------------------>

const removeAvatarPermanently = asyncHandler(async (req, res) => {
  const user = await User.findById({ _id: req.user?._id });
  if (!user) {
    throw new apiError(404, "User doesn't exist");
  }

  const publicId = user.publicId;
  if (!publicId) {
    throw new apiError(404, "Image doesn't exist");
  }

  await user.updateOne({ image: null, publicId: null });
  await deleteFromCloudinary(publicId);

  return res
    .status(200)
    .json(
      new apiResponse(200, { publicId: publicId }, "Image deleted Successfully")
    );
});

// <---------------profileUpdate------------------------>

const profileUpdate = asyncHandler(async (req, res) => {
  const { fullname, location, phone, email, role, salesPersonId } = req.body;

  const loggedInUser = await User.findById(req.user?._id);

  if (!loggedInUser) {
    throw new apiError(404, "User doesn't exist");
  }

  if (salesPersonId) {
    if (!mongoose.isValidObjectId(salesPersonId)) {
      throw new apiError(400, "Invalid sales person ID");
    }

    if (loggedInUser.role !== "admin") {
      throw new apiError(403, "Only admin can update salesperson profile");
    }

    const updatedSales = await User.findByIdAndUpdate(
      salesPersonId,
      { fullname, location, role, phone, email },
      { new: true, runValidators: true }
    );

    if (!updatedSales) {
      throw new apiError(404, "Salesperson not found");
    }

    return res.status(200).json(
      new apiResponse(200, updatedSales, "Salesperson profile updated successfully")
    );
  }

  if (fullname !== undefined) loggedInUser.fullname = fullname;
  if (location !== undefined) loggedInUser.location = location;
  if (phone !== undefined) loggedInUser.phone = phone;
  if (email !== undefined) loggedInUser.email = email;

  if (role && loggedInUser.role !== "admin") {
    throw new apiError(403, "Only admin can change role");
  }

  if (role) loggedInUser.role = role;

  await loggedInUser.save({ validateBeforeSave: false });

  return res.status(200).json(
    new apiResponse(200, loggedInUser, "Profile updated successfully")
  );
});


export { avatarUpdate, profileUpdate, removeAvatarPermanently };