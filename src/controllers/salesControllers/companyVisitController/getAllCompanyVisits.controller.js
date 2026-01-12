import mongoose from "mongoose";
// import { CompanyVisit } from "../../../models/companyVisit.model.js";
import { apiResponse, asyncHandler, CompanyVisit } from "../allImports.js";

const getAllCompanyVisits = asyncHandler(async (req, res) => {
  const {
    company,
    status,
    meetingType,
    outcome,
    companyName,
    companyCity,
    page = 1,
    limit = 10,
  } = req.query;

  const skip = (page - 1) * limit;
  const matchStage = {};

  // Visit-level filters
  if (company) matchStage.company = new mongoose.Types.ObjectId(company);
  if (status) matchStage.status = status;
  if (meetingType) matchStage.meetingType = meetingType;
  if (outcome) matchStage.outcome = outcome;
  matchStage.role = "sales"

  const pipeline = [
    { $match: matchStage },

    // Join company
    {
      $lookup: {
        from: "companies",
        localField: "company",
        foreignField: "_id",
        as: "company",
      },
    },
    { $unwind: "$company" },

    // Company-level filters
    ...(companyName || companyCity || companyPincode || companyState
      ? [
          {
            $match: {
              ...(companyName && {
                "company.companyName": { $regex: companyName, $options: "i" },
              }),
              ...(companyCity && {
                "company.companyCity": { $regex: companyCity, $options: "i" },
              }),
              ...companyPincode,
              ...companyState,
            },
          },
        ]
      : []),

    // Join salesPerson
    {
      $lookup: {
        from: "users",
        localField: "salesPerson",
        foreignField: "_id",
        as: "salesPerson",
      },
    },
    { $unwind: "$salesPerson" },

    // Sort
    { $sort: { createdAt: -1 } },

    // Pagination
    { $skip: skip },
    { $limit: Number(limit) },
  ];

  const visits = await CompanyVisit.aggregate(pipeline);

  // Count pipeline (same filters, no skip/limit)
  const countPipeline = pipeline.filter(
    (stage) => !stage.$skip && !stage.$limit && !stage.$sort
  );

  countPipeline.push({ $count: "total" });

  const countResult = await CompanyVisit.aggregate(countPipeline);
  const totalVisits = countResult[0]?.total || 0;

  res
    .status(200)
    .json(
      new apiResponse(
        200,
        visits,
        { page: Number(page), limit: Number(limit), totalVisits },
        "Company visits fetched (aggregation)"
      )
    );
});

export { getAllCompanyVisits };

// const getAllCompanyVisits = asyncHandler(async (req, res) => {
//   const queryParams = req.query;
//   const allowedFields = ["company", "status", "meetingType", "outcome"];

//   const filter = {};
//   for (const fields of allowedFields) {
//     if (queryParams[fields]) {
//       filter[fields] = queryParams[fields];
//     }
//   }

//   if (queryParams.companyName) {
//     filter.companyName = {
//       $regex: queryParams.companyName,
//       $options: "i",
//     };
//   }

//   if (queryParams.companyCity) {
//     filter.companyCity = {
//       $regex: queryParams.companyCity,
//       $options: "i",
//     };
//   }

//   const page = queryParams.page || 1;
//   const limit = queryParams.limit || 10;
//   const skip = (page - 1) * limit;

//   const getAllCompanyVisits = await CompanyVisit.find(filter)
//     .populate("company", "companyName companyCity companyPincode companyState")
//     .skip(skip)
//     .limit(limit)
//     .sort({ createdAt: -1 });

//   res
//     .status(200)
//     .json(
//       new apiResponse(
//         200,
//         getAllCompanyVisits,
//         { totalVisits: getAllCompanyVisits.length },
//         "All company fetched succesfully"
//       )
//     );
// });

// export { getAllCompanyVisits };