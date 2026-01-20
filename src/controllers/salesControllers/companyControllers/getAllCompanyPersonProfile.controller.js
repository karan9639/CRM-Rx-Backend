import { isValidObjectId } from "mongoose";
// import { CompanyPerson } from "../../../models/companyPerson.model.js";
import { asyncHandler, apiResponse, apiError, CompanyPerson } from "../allImports.js";

const getAllCompanyPersonProfile = asyncHandler(async (req, res) => {
  const { companyId } = req.params;
  if (!isValidObjectId(companyId)) {
    throw new apiError(400, "Invalid Object Id");
  }

  const allCompanyPersonProfile = await CompanyPerson.find({
    company: companyId,
  });

  return res
    .status(200)
    .json(
      new apiResponse(200,
      allCompanyPersonProfile,
      "All companies's person details fetched successfully"
    ));
});

export { getAllCompanyPersonProfile };
