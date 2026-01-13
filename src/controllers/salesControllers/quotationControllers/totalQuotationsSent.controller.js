import { apiResponse, asyncHandler, Company } from "../allImports.js";

const totalQuotationsSent = asyncHandler(async (request, response) => {
    const allQuotations = await Company.aggregate([
        {
            $match: {
                quotations: {$exists: true, $ne: []}
            }
        },

        {
            $addFields: {
                quotationsCount: {$size: "$quotations"}
            }
        },

        // {
        //     $group: {
        //         _id: null,
        //         totalRecipients: {$sum: 1},
        //         totalQuotations: {$sum: "$quotationsCount"}
        //     }
        // },
    ]);

    return response.status(200)
    .json(
        new apiResponse(200, allQuotations, "Fetched")
    )
});

export {totalQuotationsSent}