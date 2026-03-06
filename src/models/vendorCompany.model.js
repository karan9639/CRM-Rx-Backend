import mongoose, { Schema } from "mongoose";

const vendorCompanySchema = new Schema({
    vendorCompanyName: {
        type: String,
        trim: true,
        required: true,
    },

    vendorCompanyAddressLine1: {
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

    // vendorCompanyPincode: {
    //   type: String,
    //   required: false,
    //   trim: true,
    // },

    vendorCompanyCreatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

}, {timestamps: true});

export const VendorCompany = mongoose.model("VendorCompany", vendorCompanySchema);