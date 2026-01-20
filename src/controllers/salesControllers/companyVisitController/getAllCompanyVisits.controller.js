import mongoose from "mongoose";
import { apiResponse, asyncHandler, CompanyVisit } from "../allImports.js";

const getAllCompanyVisits = asyncHandler(async (req, res) => {
    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const companyVisits = await CompanyVisit.aggregate([
        {
            $match: {
                salesPerson: req.user._id 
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
                            phone: 1,
                            email: 1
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
        salesPerson: req.user._id
    });

    return res.status(200)
    .json(
        new apiResponse(200, {page, totalCompanyVisits: totalVisits, totalPages: Math.ceil(totalVisits/limit), companyVisits}, "Company visits fetched successfully")
    )
});

export { getAllCompanyVisits };