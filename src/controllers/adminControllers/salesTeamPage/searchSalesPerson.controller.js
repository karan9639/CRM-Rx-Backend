import { apiError, apiResponse, asyncHandler, User } from "../../salesControllers/allImports.js";

const searchSalesPerson = asyncHandler(async (request, response) => {
    const { salesPersonName, email, phone } = request.query;

    if (!salesPersonName && !email && !phone) {
        throw new apiError(400, "At least one search parameter is required");
    }

    const filter = {};

    if (salesPersonName) {
        filter.fullname = { $regex: salesPersonName, $options: "i" };
    }

    if (email) {
        filter.email = { $regex: email, $options: "i" };
    }

    if (phone) {
        filter.phone = phone;
    }

    const foundSalesPersons = await User.find(filter);

    if (!foundSalesPersons.length) {
        throw new apiError(404, "No sales person found");
    }

    return response.status(200).json(
        new apiResponse(200, foundSalesPersons, "Sales persons fetched successfully")
    );
});

export { searchSalesPerson };
