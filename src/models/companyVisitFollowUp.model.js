import mongoose, { Schema } from "mongoose";

const companyVisitFollowUpSchema = new Schema({
    firstCompanyVisit: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CompanyVisit",
        required: true,
    },

    followUps: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CompanyVisit",
            required: true,
        }
    ],
}, {timestamps: true});

companyVisitFollowUpSchema.index({firstCompanyVisit: 1});

export const CompanyVisitFollowUp = mongoose.model("CompanyVisitFollowUp", companyVisitFollowUpSchema);