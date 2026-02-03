import mongoose from "mongoose";
import { apiError, apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const createVendorSale = asyncHandler(async (request, response) => {
    const {projectName, product, vendor, potentialOrderValue, additionalNotes} = request.body;

    if(product === undefined || product === null || product.toString().trim() === ""){
        throw new apiError(400, "product is required")
    }

    if(!vendor){
        throw new apiError(400, "vendor is required")
    }

    if(!mongoose.isValidObjectId(vendor)){
        throw new apiError(400, "Vendor Id is invalid")
    }

    await VendorSale.create({
        projectName,
        product,
        vendor,
        vendorSaleCreatedBy: request.user._id,
        potentialOrderValue: potentialOrderValue || "0",
        additionalNotes: additionalNotes || "",
    });

    return response.status(201)
    .json(
        new apiResponse(201, {},  "Vendor sale created successfully")
    )

});

export {createVendorSale}