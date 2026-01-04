import mongoose, { Schema } from "mongoose";

const companyPersonSchema = new Schema({
    fullname: {
        type: String,
        trim: true,
        required: false,
        lowercase: true,
    },

    role: {
        type: String,
        trim: true,
        required: false,
        lowercase: true,
    },

    phone: {
        type: String,
        required: false,
    },
 
    email: {
        type: String,
        lowercase: true,
        trim: true,
        required: false,
    },   
    
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true,
    },

    companyPersonCreatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

}, {timestamps: true});

companyPersonSchema.index({email: 1}, {unique: true, sparse: true});
companyPersonSchema.index({phone: 1}, {unique: true, sparse: true});

export const CompanyPerson = mongoose.model("CompanyPerson", companyPersonSchema);