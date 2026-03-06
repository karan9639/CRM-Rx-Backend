// import { Company } from "../../../models/company.model.js";
import { apiError, apiResponse, asyncHandler, Company } from "../../../controllers/salesControllers/allImports.js";

const companyPage = asyncHandler(async (req, res) => {
  const queryParams = req.query;
  const allowedFields = [
    "companyName",
    "companyCity",
    "companyState",
    // "companyPincode",
  ];

  const page = Number(queryParams.page) || 1;
  const limit = Number(queryParams.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { role: "sales" };
  for (const fields of allowedFields) {
    if (queryParams[fields]) {
      filter[fields] = queryParams[fields];
    }
  }

  if (queryParams.companyName) {
    filter.companyName = {
      $regex: queryParams.companyName,
      $options: "i",
    };
  }

  if (queryParams.companyCity) {
    filter.companyCity = {
      $regex: queryParams.companyCity,
      $options: "i",
    };
  }

  const getAllCompany = await Company.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalCompany = await Company.countDocuments(filter);
  if (totalCompany) {
    throw new apiError(404, "No company found");
  }
  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        { getAllCompany, page: page, limit: limit, totalCompany: totalCompany },
        "All company fetched successfully"
      )
    );
});

export { companyPage };
