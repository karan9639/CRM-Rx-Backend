import { Company } from "../../models/company.model.js";
import { asyncHandler, apiResponse } from "../allImports.js";

const getAllCompaniesProfile = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const allCompanyProfile = await Company.find().skip(skip).limit(limit);

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        allCompanyProfile,
        { page, limit, totalCompanies: allCompanyProfile.length },
        "all companies fetched successfully"
      )
    );
});
export { getAllCompaniesProfile };
