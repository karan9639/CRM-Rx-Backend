import { isValidObjectId } from "mongoose";
// import { CompanyPerson } from "../../../models/companyPerson.model.js";
import { apiError, apiResponse, asyncHandler, CompanyPerson } from "../allImports.js";

const updateCompanyPersonProfile = asyncHandler(async (req, res) => {
  const { companyPersonId } = req.params;

  if (!isValidObjectId(companyPersonId)) {
    throw new apiError(400, "Invalid Object Id");
  }

  const allowedFields = ["email", "fullname", "role", "phone"];
  const updatedFields = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      const value = req.body[field];

      if (
        typeof value === "string" &&
        value.trim() === ""
      ) {
        throw new apiError(400, `${field} cannot be empty`);
      }

      updatedFields[field] =
        typeof value === "string" ? value.trim() : value;
    }
  }
  
  if (Object.keys(updatedFields).length === 0) {
    throw new apiError(400, "No valid fields provided for update");
  }

  const updatedcompanyPersonProfile = await CompanyPerson.findOneAndUpdate(
    { _id: companyPersonId },
    { $set: updatedFields },
    { new: true, runValidators: true }
  );

  if (!updatedcompanyPersonProfile) {
    throw new apiError(404, "company not found");
  }

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        updatedcompanyPersonProfile,
        "company person's profile updated"
      )
    );
});

export { updateCompanyPersonProfile };
