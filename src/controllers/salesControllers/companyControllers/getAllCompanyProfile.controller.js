import { asyncHandler, apiResponse, Company } from "../allImports.js";

const getAllCompaniesProfile = asyncHandler(async (req, res) => {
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

  const filter = {};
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

  if (queryParams.companyState) {
    filter.companyState = {
      $regex: queryParams.companyState,
      $options: "i",
    };
  }

  // if (queryParams.companyPincode) {
  //   filter.companyPincode = {
  //     $regex: queryParams.companyPincode,
  //     $options: "i",
  //   };
  // }

  if (queryParams.companyCity) {
    filter.companyCity = {
      $regex: queryParams.companyCity,
      $options: "i",
    };
  }

  const result = await Company.find(filter)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  const totalCompany = await Company.countDocuments(filter);

  return res.status(200).json(
    new apiResponse(200, {
      page,
      totalPages: Math.ceil(totalCompany/limit),
      totalCompany,
      result,
    })
  );
});

export { getAllCompaniesProfile };
