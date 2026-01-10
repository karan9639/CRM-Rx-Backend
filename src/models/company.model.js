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
          required: true,
        },
        publicId: {
          type: String,
          required: true,
        },
        resourceType: {
          type: String,
          enum: ["image", "raw", "video"],
          required: true,
        },
        format: {
          type: String, // pdf, jpg, png
          required: true,
        },
        uploadedAt: {
          type: Date,
          default: Date.now,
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
          required: true,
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
