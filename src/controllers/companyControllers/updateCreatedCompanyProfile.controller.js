import { isValidObjectId } from "mongoose";
import { Company } from "../../models/company.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const updateCreatedCompanyProfile = asyncHandler(async (req, res) => {
  const { companyId } = req.params;

  if (!isValidObjectId(companyId)) {
    throw new apiError(400, "Invalid Company Id");
  }

  const allowedFields = [
    "companyName",
    "companyAddressLine1",
    "companyCity",
    "companyPincode",
    "companyState",
  ];

  const updatedFields = {};
  for (const fields of allowedFields) {
    if (req.body[fields] !== undefined) {
      updatedFields[fields] =
        typeof req.body[fields] === "string"
          ? req.body[fields].trim()
          : req.body[fields];
    }
  }
  
   if (!Object.keys(updatedFields).length) {
    throw new apiError(400, "No valid fields provided for update");
  }

  const updatedCompany = await Company.findOneAndUpdate(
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
        updatedCompany,
        "company profile updated successfully"
      )
    );
});

export { updateCreatedCompanyProfile };
