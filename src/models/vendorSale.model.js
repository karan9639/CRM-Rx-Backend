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
    },

    vendor: {
        type: Schema.Types.ObjectId,
        ref: "Vendor",
        required: true,
    },

    vendorSaleCreatedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

}, {timestamps: true});

export const VendorSale = mongoose.model("VendorSale", vendorSaleSchema);