import mongoose, { Schema } from "mongoose";

const vendorSaleSchema = new Schema({
    projectName: {
        type: String,
        trim: true,
    },  

    product: {
        type: String,
        enum: ["POP", "Frp Regular", "Frp Eco", "Bond", "Gypsum Plaster"],
        required: true,
        index: true,
    },

    vendor: {
        type: Schema.Types.ObjectId,
        ref: "Vendor",
        required: true,
        index: true,
    },

    potentialOrderValue: {
        type: String,
        default: "0",
    },

    additionalNotes: {
        type: String,
        trim: true,
    },

    vendorSaleCreatedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },

}, {timestamps: true});

export const VendorSale = mongoose.model("VendorSale", vendorSaleSchema);