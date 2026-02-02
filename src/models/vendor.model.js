import mongoose, { Schema } from "mongoose";

const vendorSchema = new Schema({
    //Vendor personal details
    vendorName: {
        type: String,
        trim: true,
        required: true,
    },

    vendorPhone: {
        type: String,
        trim: true,
        required: true,
    },

    vendorEmail: {
        type: String,
        trim: true,
        required: false,
        lowercase: true
    },
    
    //vendor company details
    vendorCompanyName: {
        type: String,
        trim: true,
        required: true,
    },

    vendorCompanyAddressLine: {
      type: String,
      required: true,
      trim: true,
    },

    vendorCompanyCity: {
      type: String,
      required: true,
      trim: true,
    },

    vendorCompanyState: {
      type: String,
      required: true,
      trim: true,
    },

    vendorCompanyPincode: {
      type: String,
      required: true,
      trim: true,
    },

    vendorCreatedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },

}, {timestamps: true});

export const Vendor = mongoose.model("Vendor", vendorSchema);