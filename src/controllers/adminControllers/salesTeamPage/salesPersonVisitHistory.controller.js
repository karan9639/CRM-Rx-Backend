import mongoose from "mongoose";
import { apiResponse, asyncHandler, CompanyVisit } from "../../salesControllers/allImports.js";

const salesPersonVisitHistory = asyncHandler(async (request, response) => {
    const limit = parseInt(request.query.limit) || 10;
    const page = parseInt(request.query.page) || 1;
    const skip = (page - 1) * limit;

    const {salesPersonId} = request?.params;

    const companyVisits = await CompanyVisit.aggregate([
        {
            $match: {
                salesPerson: new mongoose.Types.ObjectId(salesPersonId)
            }
        },

        {
            $sort: {
                createdAt: -1
            }
        },

        {
            $lookup: {
                from: "users",
                let: {salesPersonId: "$salesPerson"},
                pipeline: [
                    {
                        $match: {
                            $expr: {$eq: ["$_id", "$$salesPersonId"]}
                        }
                    },
                    {
                        $project: {
                            fullname: 1,
                            email: 1,
                            phone: 1,
                            image: 1,
                        }
                    }
                ],
                as: "salesPerson"
            }
        },

        {
            $lookup: {
                from: "companypeople",
                localField: "contactPerson",
                foreignField: "_id",
                as: "contactPersonDetails"
            }
        },

        {
            $lookup: {
                from: "companies",
                let: {companyId: "$company"},
                pipeline: [
                    {
                        $match: {
                            $expr: {$eq: ["$_id", "$$companyId"]}
                        }
                    }
                ],
                as: "company"
            },
        },

        {
            $skip: skip,
        },

        {
            $limit: limit,
        },

    ]);

    const totalVisits = await CompanyVisit.countDocuments({
        salesPerson: salesPersonId,
    });

    return response.status(200)
    .json(
        new apiResponse(200, {page, totalCompanyVisits: totalVisits, totalPages: Math.ceil(totalVisits/limit), companyVisits}, "Sales person visit history fetched successfully")
    )
});

export {salesPersonVisitHistory}