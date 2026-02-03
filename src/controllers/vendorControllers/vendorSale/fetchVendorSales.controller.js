import { apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const fetchVendorSales = asyncHandler(async (request, response) => {
    const vendorSales = await VendorSale.find({})
    .populate("vendor", "vendorName vendorPhone vendorCompanyName vendorCompanyAddressLine vendorCompanyCity vendorCompanyPincode vendorCompanyState")
    .populate("vendorSaleCreatedBy", "fullname phone email image");

    return response.status(200)
    .json(
        new apiResponse(200, vendorSales, "Vendor sales fethed successfully")
    )

});

export {fetchVendorSales}