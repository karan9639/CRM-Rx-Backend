import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, Vendor } from "../salesControllers/allImports.js";

const deleteVendor = asyncHandler(async (request, response) => {
    const {vendorId} = request?.params;

    if(!mongoose.isValidObjectId(vendorId)){
        throw new apiError(400, "Invalid vendor ID")
    }

    await Vendor.findByIdAndDelete(vendorId);

    return response.status(200)
    .json(
        new apiResponse(200, {}, "Vendor deleted successfully")
    )

});

export {deleteVendor}