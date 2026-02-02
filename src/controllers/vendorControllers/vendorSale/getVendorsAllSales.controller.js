import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const getVendorsAllSales = asyncHandler(async (request, response) => {
    const {vendorId} = request?.params;

    if(!mongoose.isValidObjectId(vendorId)){
        throw new apiError(400, "Invalid vendor ID")
    }

    const allSalesOfVendor = await VendorSale.find({
        vendor: vendorId,
    }).populate("vendorSaleCreatedBy", "fullname phone email image");

    return response.status(200)
    .json(
        new apiResponse(200, allSalesOfVendor, "Sales of a vendor fetched successfully")
    )

});

export {getVendorsAllSales}