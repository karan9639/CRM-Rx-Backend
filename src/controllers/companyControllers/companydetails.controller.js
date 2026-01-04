import { Company } from "../../models/company.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const companyDetails = asyncHandler(async (req, res) => {
  const {
    companyName,
    companyAddressLine1,
    companyCity,
    companyPincode,
    companyState,
  } = req.body;
  if (
    [
      companyName,
      companyAddressLine1,
      companyCity,
      companyPincode,
      companyState,
    ].some((emptyField) => emptyField === "")
  ) {
    throw new apiError(400, "All fields are Mandatory");
  }

  if (!req.user || !req.user?._id) {
    throw new apiError(401, "Unauthorized");
  }

  const companyCreated = await Company.create({
    companyName,
    companyAddressLine1,
    companyCity,
    companyPincode,
    companyState,
    companyCreatedBy: req.user?._id,
  });

  return res
    .status(201)
    .json(
      new apiResponse(
        201,
        { companyCreated },
        "company details created successfully"
      )
    );
});

export { companyDetails };