import { apiResponse, asyncHandler, Company } from "../allImports.js";

const getQuotationsOfSalesPerson = asyncHandler(async (request, response) => {

    const page = parseInt(request.query.page) || 1;
    const limit = parseInt(request.query.limit) || 10;
    const skip = (page - 1) * limit;

    const quotations = await Company.find({
        "quotations.quotationSendBy": request.user._id,
    }).sort({createdAt: -1})
    .select("-companyCreatedBy")
    .skip(skip)
    .limit(limit);

    const totalQuotations = await Company.countDocuments({"quotations.quotationSendBy": request.user._id});

    return response.status(200)
    .json(
        new apiResponse(200, {page, totalPages: Math.ceil(totalQuotations/limit), quotations}, "Quotations fetched successfully")
    )
});

export {getQuotationsOfSalesPerson}