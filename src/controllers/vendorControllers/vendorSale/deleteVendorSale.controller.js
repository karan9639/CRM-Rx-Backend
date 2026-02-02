import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const deleteVendorSale = asyncHandler(async (request, response) => {
    const {vendorSaleId} = request?.params;

    if(!mongoose.isValidObjectId(vendorSaleId)){
        throw new apiError(400, "Vendor sale ID is invalid")
    }

    await VendorSale.findByIdAndDelete(vendorSaleId);

    return response.status(200)
    .json(
        new apiResponse(200, {}, "Vendor sale deleted successfully")
    )

});

export {deleteVendorSale}