import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const editVendorSale = asyncHandler(async (request, response) => {
  const { vendorSaleId } = request.params;
  const { projectName, product, vendor } = request.body;

  if (!vendorSaleId) {
    throw new apiError(400, "Vendor sale ID is required");
  }

  if (!mongoose.isValidObjectId(vendorSaleId)) {
    throw new apiError(400, "Vendor sale ID is invalid");
  }

  const updateData = {};

  if (product !== undefined) {
    if (product === null || product.toString().trim() === "") {
      throw new apiError(400, "product cannot be empty");
    }
    updateData.product = product;
  }

  if (vendor !== undefined) {
    if (!vendor) {
      throw new apiError(400, "vendor is required");
    }
    if (!mongoose.isValidObjectId(vendor)) {
      throw new apiError(400, "Vendor Id is invalid");
    }
    updateData.vendor = vendor;
  }

  if (projectName !== undefined) {
    updateData.projectName = projectName;
  }

  if (Object.keys(updateData).length === 0) {
    throw new apiError(400, "No valid fields provided for update");
  }

  updateData.vendorSaleUpdatedBy = request.user._id;

  const updatedVendorSale = await VendorSale.findByIdAndUpdate(
    vendorSaleId,
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!updatedVendorSale) {
    throw new apiError(404, "Vendor sale not found");
  }

  return response.status(200)
    .json(
        new apiResponse(200, updatedVendorSale, "Vendor sale updated successfully")
    );
});

export { editVendorSale };
