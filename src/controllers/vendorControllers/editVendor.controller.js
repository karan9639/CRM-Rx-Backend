import { apiError, apiResponse, asyncHandler, Vendor } from "../salesControllers/allImports.js";

const editVendor = asyncHandler(async (request, response) => {
  const { vendorId } = request.params;

  if (!vendorId) {
    throw new apiError(400, "Vendor ID is required");
  }

  const updateData = {};

  for (const [field, value] of Object.entries(request.body)) {
    if (value === undefined) continue;

    if (value === null || value.toString().trim() === "") {
      throw new apiError(400, `${field} cannot be empty`);
    }

    updateData[field] = value;
  }

  if (Object.keys(updateData).length === 0) {
    throw new apiError(400, "No valid fields provided for update");
  }

  const updatedVendor = await Vendor.findByIdAndUpdate(
    vendorId,
    { $set: updateData },
    { new: true, runValidators: true }
  ).populate("vendorCreatedBy", "fullname phone email role image");

  if (!updatedVendor) {
    throw new apiError(404, "Vendor not found");
  }

  return response
    .status(200)
    .json(new apiResponse(200, updatedVendor, "Vendor updated successfully"));
});

export { editVendor };