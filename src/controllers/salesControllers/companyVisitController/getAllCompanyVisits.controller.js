import { apiResponse, asyncHandler, CompanyVisit } from "../allImports.js";

const getAllCompanyVisits = asyncHandler(async (req, res) => {
    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const companyVisits = await CompanyVisit.aggregate([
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
            $skip: skip,
        },

        {
            $limit: limit,
        },

        {
            $sort: {
                createdAt: -1
            }
        }

    ]);

    const totalVisits = companyVisits.length;

    return res.status(200)
    .json(
        new apiResponse(200, {page, totalPages: Math.ceil(totalVisits/limit), companyVisits}, "Company visits fetched successfully")
    )
});

export { getAllCompanyVisits };