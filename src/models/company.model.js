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

    quotations: [
      {
        url: {
          type: String,
          default: null,
        },
        publicId: {
          type: String,
          default: null,
        },
        resourceType: {
          type: String,
          enum: ["image", "raw", "video"],
        },
        format: {
          type: String,
          default: null,
        },
        uploadedAt: {
          type: Date,
          default: Date.now,
          default: null,
        },

        emailBody: {
          type: String,
        },

        emailSubject: {
          type: String,
        },

        quotationSendBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        }
      }
    ],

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

export const Company = mongoose.model("Company", companySchema);
