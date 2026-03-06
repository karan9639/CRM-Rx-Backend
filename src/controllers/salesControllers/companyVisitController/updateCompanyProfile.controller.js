import { isValidObjectId } from "mongoose";
// import { Company } from "../../../models/company.model.js";
import { apiError, apiResponse, asyncHandler, Company } from "../allImports.js";

const updateCompanyProfile = asyncHandler(async (req, res) => {
  const { companyId } = req.params;

  if (!isValidObjectId(companyId)) {
    throw new apiError(400, "Invalid Company Id");
  }

  const allowedFields = [
    "companyName",
    "companyAddressLine1",
    "companyCity",
    // "companyPincode",
    "companyState",
  ];

  const updatedFields = {};
  for (const fields of allowedFields) {
    if (req.body[fields] !== undefined) {
      updatedFields[fields] = req.body[fields].trim();
    }
  }

  if (Object.keys(updatedFields).length===0) {
    throw new apiError(400, "No valid fields provided for update");
  }

  const updatedCompanyProfile = await Company.findOneAndUpdate(
    { _id: companyId },
    {
      $set: updatedFields,
    },
    { new: true, runValidators: true }
  );

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        updatedCompanyProfile,
        "company profile updated successfully"
      )
    );
});

export { updateCompanyProfile };
