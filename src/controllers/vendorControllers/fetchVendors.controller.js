import { apiResponse, asyncHandler, Vendor } from "../salesControllers/allImports.js";

const fetchVendors = asyncHandler(async (request, response) => {
    const vendors = await Vendor.find({}).populate("vendorCreatedBy", "fullname phone email role image");

    return response.status(200)
    .json(
        new apiResponse(200, vendors, "Vendors fetched successfully")
    )
});

export {fetchVendors}