import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, Vendor } from "../salesControllers/allImports.js";

const viewVendor = asyncHandler(async (request, response) => {
    const {vendorId} = request?.params;

    if(!mongoose.isValidObjectId(vendorId)){
        throw new apiError(400, "Invalid vendor ID")
    }

    const vendor = await Vendor.findById(vendorId).populate("vendorCreatedBy", "fullname phone email role image");

    return response.status(200)
    .json(
        new apiResponse(200, vendor, "Vendor fetched successfully")
    )

});

export {viewVendor}