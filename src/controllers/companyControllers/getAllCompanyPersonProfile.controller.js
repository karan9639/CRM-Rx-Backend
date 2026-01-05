import { CompanyPerson } from "../../models/companyPerson.model.js";
import { asyncHandler, apiResponse } from "../allImports.js";

const getAllCompanyPersonProfile = asyncHandler(async (_, res) => {
  const allCompanyPersonProfile = await CompanyPerson.find();
  return res
    .status(200)
    .json(
      new apiResponse(200),
      allCompanyPersonProfile,
      "all companies's person details fetched successfully"
    );
});

export { getAllCompanyPersonProfile };
