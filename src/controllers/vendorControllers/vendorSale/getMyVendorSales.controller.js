import { apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const getMyVendorSales = asyncHandler(async (request, response) => {

    const page = parseInt(request.query?.page) || 1;
    const limit = parseInt(request.query?.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {
        vendorSaleCreatedBy: request.user._id,
    }

    const myVendorSales = await VendorSale.find(filter).populate("vendor", "vendorName vendorPhone vendorCompanyName vendorCompanyAddressLine").skip(skip).limit(limit);

    const totalVendorSales = await VendorSale.countDocuments(filter);

    return response.status(200).json(
      new apiResponse(200,
        {
          page,
          totalPages: Math.ceil(totalVendorSales / limit),
          totalVendorSales,
          myVendorSales,
        },
        "My vendor sales fetched successfully",
      ),
    );
});

export {getMyVendorSales}