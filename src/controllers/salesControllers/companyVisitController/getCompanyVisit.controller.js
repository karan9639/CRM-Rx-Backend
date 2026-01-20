import mongoose, { isValidObjectId } from "mongoose";
import { apiError, apiResponse, asyncHandler, CompanyVisitFollowUp, CompanyVisit } from "../allImports.js";
// import { CompanyVisit } from "../../../models/companyVisit.model.js";

const getCompanyVisit = asyncHandler(async (req, res) => {
  const { companyVisitId } = req.params;
  if (!isValidObjectId(companyVisitId)) {
    throw new apiError(400, "Invalid Object Id");
  }

  const getCompanyVisit = await CompanyVisit.findById(companyVisitId)    
    .populate("salesPerson", "fullname phone image")
    .populate("company", "companyName companyCity")
    .populate("contactPerson", "fullname email phone role");
    
  if (!getCompanyVisit) {
    throw new apiError(404, "Company visit not found");
  }

  const followUps = await CompanyVisitFollowUp.aggregate([
    {
      $match: {
        firstCompanyVisit: new mongoose.Types.ObjectId(companyVisitId),
      }
    },

    {
      $lookup: {
        from: "companyvisits",
        localField: "followUps",
        foreignField: "_id",
        as: "companyVisitFollowUps"
      }
    },

    {
      $unwind: "$companyVisitFollowUps",
    },

    {
      $lookup: {
        from: "users",
        let: { salesPersonId: "$companyVisitFollowUps.salesPerson" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$_id", "$$salesPersonId"] },
            },
          },
          {
            $project: {
              _id: 1,
              fullname: 1,
              phone: 1,
              email: 1,
            },
          },
        ],
        as: "companyVisitFollowUps.salesPerson",
      },
    },
    {
      $unwind: {
        path: "$companyVisitFollowUps.salesPerson",
        preserveNullAndEmptyArrays: true,
      },
    },

    {
      $lookup: {
        from: "companies",
        let: {companyId: "$companyVisitFollowUps.company"},
        pipeline: [
          {
            $match: {
              $expr: {$eq: ["$_id", "$$companyId"]}
            }
          },

          {
            $project: {
              _id: 1,
              companyName: 1,
              companyCity: 1
            }
          }
        ],
        as: "companyVisitFollowUps.company"
      }
    },

    {
      $unwind: {
        path: "$companyVisitFollowUps.company",
        preserveNullAndEmptyArrays: true,
      },
    },

    {
      $lookup: {
        from: "companypeople",
        let: {contactPersonIds: "$companyVisitFollowUps.contactPerson"},
        pipeline: [
          {
            $match: {
              $expr: {$in: ["$_id", "$$contactPersonIds"]}
            }
          },

          {
            $project: {
              _id: 1,
              fullname: 1,
              email: 1,
              phone: 1,
              role: 1,
            }
          }
        ],
        as: "companyVisitFollowUps.contactPersons"
      }
    },

    {
      $sort: {
        createdAt: -1
      }
    }
  ])

  return res
    .status(200)
    .json(
      new apiResponse(200, {getCompanyVisit, followUps}, "company fetched successfully")
    );
});

export { getCompanyVisit };
