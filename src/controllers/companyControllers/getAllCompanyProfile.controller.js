import { Company } from "../../models/company.model.js";
import { asyncHandler, apiResponse } from "../allImports.js";

const getAllCompaniesProfile = asyncHandler(async (_, res) => {
  const allCompanyProfile = await Company.find();
  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        allCompanyProfile,
        { totalCompanies: allCompanyProfile.length },
        "all companies fetched successfully"
      )
    );
});
export { getAllCompaniesProfile };