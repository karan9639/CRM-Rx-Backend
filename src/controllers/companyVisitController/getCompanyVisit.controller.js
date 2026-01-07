import { isValidObjectId } from "mongoose";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";
import { CompanyVisit } from "../../models/companyVisit.model.js";

const getCompanyVisit = asyncHandler(async (req, res) => {
  const { companyVisitId } = req.params;
  if (!isValidObjectId(companyVisitId)) {
    throw new apiError(400, "Invalid Object Id");
  }

  const getCompanyVisit = await CompanyVisit.findOne({ _id: companyVisitId });
  if (!getCompanyVisit) {
    throw new apiError(404, "Company visit not found");
  }
  return res
    .status(200)
    .json(
      new apiResponse(200, getCompanyVisit, "company fetched successfully")
    );
});

export { getCompanyVisit };
