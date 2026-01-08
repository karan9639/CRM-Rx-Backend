import { CompanyVisit } from "../../models/companyVisit.model.js";
import { apiResponse, asyncHandler } from "../allImports.js";

const getAllCompanyVisits = asyncHandler(async (req, res) => {
  const getAllCompanyVisits = await CompanyVisit.find().populate("salesPerson", "fullname phone image")
                                                      .populate("company", "companyName companyCity")
  res
    .status(200)
    .json(
      new apiResponse(
        200,
        getAllCompanyVisits,
        { totalVisits: getAllCompanyVisits.length },
        "All company fetched succesfully"
      )
    );
});

export { getAllCompanyVisits };
