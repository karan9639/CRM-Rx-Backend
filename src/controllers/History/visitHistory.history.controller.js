import { CompanyVisit } from "../../models/companyVisit.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const visitHistory = asyncHandler(async (req, res) => {
  const totalVisits = await CompanyVisit.find();
  const myVisits = await CompanyVisit.find({ user: req.user?._id });
  return res
    .status(200)
    .json(new apiResponse(200, {}, "Vistory History fetched successfully"));
});

export { visitHistory };
