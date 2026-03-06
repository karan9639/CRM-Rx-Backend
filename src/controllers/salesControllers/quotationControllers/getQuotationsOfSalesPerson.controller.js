import { apiResponse, asyncHandler, Company } from "../allImports.js";

const getQuotationsOfSalesPerson = asyncHandler(async (request, response) => {

    const page = parseInt(request.query.page) || 1;
    const limit = parseInt(request.query.limit) || 10;
    const skip = (page - 1) * limit;

    const quotations = await Company.aggregate([
    {
        $match: {
        "quotations.quotationSendBy": request.user._id
        }
    },
    {
        $project: {
            companyName: 1,
            companyAddressLine1: 1,
            companyCity: 1,
            companyState: 1,
            // companyPincode: 1,
            createdAt: 1,
            updatedAt: 1,
            quotations: {
                $filter: {
                    input: "$quotations",
                    as: "q",
                    cond: {
                        $eq: ["$$q.quotationSendBy", request.user._id]
                    }
                }
            }
        }
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limit }
    ]);

    const totalQuotations = await Company.countDocuments({"quotations.quotationSendBy": request.user._id});

    return response.status(200)
    .json(
        new apiResponse(200, {page, totalPages: Math.ceil(totalQuotations/limit), quotations}, "Quotations fetched successfully")
    )
});

export {getQuotationsOfSalesPerson}