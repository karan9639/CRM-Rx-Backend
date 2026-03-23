import mongoose from "mongoose";
import {
  apiResponse,
  asyncHandler,
  CompanyVisit,
} from "../../salesControllers/allImports.js";

const allCompanyVisits = asyncHandler(async (req, res) => {
  const limit = Math.max(parseInt(req.query.limit, 10) || 10, 1);
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const skip = (page - 1) * limit;

  const match = {};

  if (req.query.company) {
    if (!mongoose.Types.ObjectId.isValid(req.query.company)) {
      return res
        .status(400)
        .json(new apiResponse(400, null, "Invalid company id"));
    }
    match.company = new mongoose.Types.ObjectId(req.query.company);
  }

  // if (req.query.status) match.status = req.query.status;
  if (req.query.meetingType) match.meetingType = req.query.meetingType;
  if (req.query.outcome) match.outcome = req.query.outcome;

  const companyVisits = await CompanyVisit.aggregate([
    { $match: match },
    { $sort: { createdAt: -1 } },

    {
      $lookup: {
        from: "users",
        let: { salesPersonId: "$salesPerson" },
        pipeline: [
          { $match: { $expr: { $eq: ["$_id", "$$salesPersonId"] } } },
          { $project: { fullname: 1, email: 1, phone: 1, image: 1 } },
        ],
        as: "salesPerson",
      },
    },
    { $unwind: { path: "$salesPerson", preserveNullAndEmptyArrays: true } },

    {
      $lookup: {
        from: "companies",
        let: { companyId: "$company" },
        pipeline: [{ $match: { $expr: { $eq: ["$_id", "$$companyId"] } } }],
        as: "company",
      },
    },
    { $unwind: { path: "$company", preserveNullAndEmptyArrays: true } },

    {
      $lookup: {
        from: "companypeople",
        let: {
          contactPersonIds: {
            $cond: [
              { $isArray: "$contactPerson" },
              "$contactPerson",
              ["$contactPerson"],
            ],
          },
        },
        pipeline: [
          { $match: { $expr: { $in: ["$_id", "$$contactPersonIds"] } } },
          { $project: { fullname: 1, role: 1, phone: 1, email: 1 } },
        ],
        as: "contactPersons",
      },
    },

    { $skip: skip },
    { $limit: limit },
  ]);

  const totalVisits = await CompanyVisit.countDocuments(match);

  return res.status(200).json(
    new apiResponse(
      200,
      {
        page,
        limit,
        totalCompanyVisits: totalVisits,
        totalPages: Math.ceil(totalVisits / limit),
        companyVisits,
      },
      "Company visits fetched successfully",
    ),
  );
});

export { allCompanyVisits };