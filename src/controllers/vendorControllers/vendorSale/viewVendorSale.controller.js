import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const viewVendorSale = asyncHandler(async (request, response) => {
    const {vendorSaleId} = request?.params;

    if(!mongoose.isValidObjectId(vendorSaleId)){
        throw new apiError(400, "Vendor sale ID is invalid")
    }

    const vendorSale = await VendorSale.findById(vendorSaleId)
    .populate("vendor", "vendorName vendorPhone vendorCompanyName vendorCompanyAddressLine vendorCompanyCity vendorCompanyPincode vendorCompanyState")
    .populate("vendorSaleCreatedBy", "fullname phone email image");

    return response.status(200)
    .json(
        new apiResponse(200, vendorSale, "Vendor sale fetched successfully")
    )

});

export {viewVendorSale}