import { apiError, apiResponse, asyncHandler, Vendor } from "../salesControllers/allImports.js";

const createVendor = asyncHandler(async (request, response) => {
    const {vendorName, vendorPhone, vendorEmail, vendorCompanyName, vendorCompanyAddressLine, vendorCompanyCity, vendorCompanyState, vendorCompanyPincode} = request.body;

    const requiredFields = {
        vendorName,
        vendorPhone,
        vendorCompanyName,
        vendorCompanyAddressLine,
        vendorCompanyCity,
        vendorCompanyState,
        // vendorCompanyPincode,
    };

    let vendorData = {};

    for(const [field, value] of Object.entries(requiredFields)){
        if(value === undefined || value === null || value.toString().trim() === ""){
            throw new apiError(400, `${field} is required`)
        }
        vendorData[field] = value;
    }

    if (vendorEmail) {
        vendorData.vendorEmail = vendorEmail;
    }

    vendorData.vendorCreatedBy = request.user._id;

    await Vendor.create(vendorData);

    return response.status(201)
    .json(
        new apiResponse(201, {}, "Vendor created successfully")
    )
    
});

export {createVendor}