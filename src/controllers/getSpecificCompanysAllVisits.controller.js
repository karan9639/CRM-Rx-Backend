import mongoose from "mongoose";
import { asyncHandler } from "../utils/asyncHandler.js";
import { CompanyVisit } from "../models/companyVisit.model.js";
import { apiResponse } from "../utils/apiResponse.js";

const getSpecificCompanysAllVisits = asyncHandler(async (request, response) => {

    const {companyId} = request?.params;

    const limit = parseInt(request.query.limit) || 10;
    const page = parseInt(request.query.page) || 1;
    const skip = (page - 1) * limit;

    const companyVisits = await CompanyVisit.aggregate([
        {
            $match: {
                company: new mongoose.Types.ObjectId(companyId) 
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
            $lookup: {
                from: "companypeople",
                let: {contactPersonIds: "$contactPerson"},
                pipeline: [
                    {
                        $match: {
                            $expr: {$in: ["$_id", "$$contactPersonIds"]}
                        }
                    },

                    {
                        $project: {
                            fullname: 1,
                            role: 1,
                            email: 1,
                            phone: 1,
                        }
                    }
                ],
                as: "contactPersons"
            }
        },

        {
            $skip: skip,
        },

        {
            $limit: limit,
        },

    ]);

    const totalVisits = await CompanyVisit.countDocuments({
        company: companyId
    });

    return response.status(200)
    .json(
        new apiResponse(200, {page, totalCompanyVisits: totalVisits, totalPages: Math.ceil(totalVisits/limit), companyVisits}, "Company visits fetched successfully")
    )
});

export {getSpecificCompanysAllVisits}