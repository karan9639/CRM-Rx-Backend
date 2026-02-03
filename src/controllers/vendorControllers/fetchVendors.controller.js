import { apiResponse, asyncHandler, Vendor } from "../salesControllers/allImports.js";

const fetchVendors = asyncHandler(async (request, response) => {
    const page = parseInt(request.query?.page) || 1;
    const limit = parseInt(request.query?.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};

    const vendorCompanyName = request.query?.vendorCompanyName;
    const vendorName = request.query?.vendorName;

    const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    if (vendorCompanyName) {
        filter.vendorCompanyName = {
            $regex: `^${escapeRegex(vendorCompanyName.toLowerCase())}`,
        };
    }

    if(vendorName){
        filter.vendorName = {
            $regex: `^${escapeRegex(vendorName.toLowerCase())}`,
        };
    }

    const vendors = await Vendor.find(filter).populate("vendorCreatedBy", "fullname phone email role image")
    .skip(skip).limit(limit);

    const totalVendors = await Vendor.countDocuments(filter);

    return response.status(200)
    .json(
        new apiResponse(200, {page, limit, totalPages: Math.ceil(totalVendors/limit), vendors}, "Vendors fetched successfully")
    )
});

export {fetchVendors}