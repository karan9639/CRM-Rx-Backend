import mongoose, { Schema } from "mongoose";

const companySchema = new Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    companyAddressLine1: {
      type: String,
      required: true,
      trim: true,
    },

    companyCity: {
      type: String,
      required: true,
      trim: true,
    },

    companyState: {
      type: String,
      required: true,
      trim: true,
    },

    companyPincode: {
      type: String,
      required: true,
      trim: true,
    },

    companyCreatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

companySchema.index({ companyPincode: 1 });
companySchema.index({ companyState: 1 });
companySchema.index({ companyCity: 1 });
companySchema.index({ companyCreatedBy: 1 });
// companySchema.index({ companyName: 1 });

export const Company = mongoose.model("Company", companySchema);
