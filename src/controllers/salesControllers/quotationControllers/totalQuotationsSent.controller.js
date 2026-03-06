import { apiResponse, asyncHandler, Company } from "../allImports.js";

const totalQuotationsSent = asyncHandler(async (request, response) => {

    const page = parseInt(request.query.page) || 1;
    const limit = parseInt(request.query.limit) || 10;
    const skip = (page - 1) * limit;

    const allQuotations = await Company.aggregate([
        {
            $match: {
            quotations: { $exists: true, $ne: [] }
            }
        },

        {
            $unwind: "$quotations"
        },

        {
            $lookup: {
                from: "users",
                let: { senderId: "$quotations.quotationSendBy" },
                pipeline: [
                    {
                        $match: {
                            $expr: { $eq: ["$_id", "$$senderId"] }
                        }
                    },
                    {
                        $project: {
                            fullname: 1,
                            email: 1,
                            phone: 1,
                            image: 1
                        }
                    }
                ],
                as: "senderDetails"
            }
        },

        {
            $addFields: {
                "quotations.sender": {
                    $arrayElemAt: ["$senderDetails", 0]
                }
            }
        },

        {
            $project: {
                senderDetails: 0
            }
        },

        {
            $group: {
                _id: "$_id",
                companyName: { $first: "$companyName" },
                companyAddressLine1: { $first: "$companyAddressLine1" },
                companyCity: { $first: "$companyCity" },
                companyState: { $first: "$companyState" },
                // companyPincode: { $first: "$companyPincode" },
                companyCreatedBy: { $first: "$companyCreatedBy" },
                createdAt: { $first: "$createdAt" },
                updatedAt: { $first: "$updatedAt" },
                quotations: { $push: "$quotations" }
            }
        },

        {
            $addFields: {
                quotationsCount: { $size: "$quotations" }
            }
        },

        { $skip: skip },
        { $limit: limit }
    ]);

    const totalQuotations = await Company.countDocuments({
        quotations: {$exists: true, $ne: []}
    });

    return response.status(200)
    .json(
        new apiResponse(200, {page, totalQuotations, totalPages: Math.ceil(totalQuotations/limit), allQuotations}, "Fetched")
    )
});

export {totalQuotationsSent}