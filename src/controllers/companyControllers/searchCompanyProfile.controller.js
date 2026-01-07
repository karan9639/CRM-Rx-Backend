import { Company } from "../../models/company.model.js";
import { apiResponse, asyncHandler } from "../allImports.js";

const searchCompanyProfile = asyncHandler(async (req, res) => {
  const allowedFields = [
    "companyName",
    "companyCity",
    "companyState",
    "companyPincode",
  ];

  const queryParams = req.query;
  const searchFilter = {};

  for (const fields of allowedFields) {
    if (queryParams[fields]) {
      searchFilter[fields] = queryParams[fields];
    }
  }

  if (queryParams.companyName) {
    searchFilter.companyName = {
      $regex: queryParams.companyName,
      $options: "i",
    };
  }

  if (queryParams.companyCity) {
    searchFilter.companyCity = {
      $regex: queryParams.companyCity,
      $options: "i",
    };
  }

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const result = await Company.find(searchFilter)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  const totalCompany = await Company.countDocuments(searchFilter);
  
  
  return res.status(200).json(
    new apiResponse(200, result.length === 0 ? [] : result, {
      page,
      limit,
      totalCompany,
    })
  );
});

export { searchCompanyProfile };
