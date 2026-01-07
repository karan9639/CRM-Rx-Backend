import mongoose from "mongoose";

const companyVisitSchema = new mongoose.Schema(
{
    salesPerson: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true,
    },

    status: {
        type: String,
        enum: ["PENDING", "IN_PROGRESS", "COMPLETED"],
        default: "PENDING",
    },

    //CHECK-IN (Step-1)----------------------------------------------------------------------------------------------------------
    checkIn: {
        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number],
                required: true,
            },
        },
        accuracy: {type: Number, required: true},
        checkedInAt: {type: Date, required: true},
    },

    //VISIT DETAILS (Step 2)----------------------------------------------------------------------------------------------------
    //Contact-Person i.e. Client's Personal Details
    contactPerson: {
        name: { type: String, trim: true },
        designation: { type: String, trim: true },
        phone: { type: String, trim: true },
        email: { type: String, trim: true, lowercase: true},
    },

    //Visit Details
    meetingType: {
        type: String,
        trim: true,
        enum: ["IN_PERSON", "PHONE_CALL", "VIDEO_CALL", "SITE_VISIT"],
        required: function () {
            return this.status === "COMPLETED";
        },
    },

    referredthrough: {
        type: String,
        trim: true,
    },  

    projectName: {
        type: String,
        trim: true,
    },  

    department: {
        type: String,
        trim: true,
    }, 

    productPitched: {
        type: String,
        trim: true,
    },
    
    //Visit Outcome
    outcome: {
        type: String,
        enum: ["Interested", "Not Interested", "Follow-up Needed", "Deal Closed", "No Meeting"],
        required: function () {
            return this.status === "COMPLETED";
        },
    },

    clientFeedback: {
        type: String,
        trim: true,
    },

    competitorInformation: {
        type: String,
        trim: true,
    },

    potentialOrderValue: {
        type: Number,
        min: 0,
    },

    nextFollowupDate: {
        type: Date,
    },

    additionalNotes: {
        type: String,
        trim: true,
    },

    //CHECK-OUT (Step-3))----------------------------------------------------------------------------------------------------
    checkOut: {
        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number],
            },
        },
        accuracy: Number,
        checkedOutAt: Date,
    },
},
{ timestamps: true }
);

//Geo indexes
companyVisitSchema.index({ "checkIn.location": "2dsphere" });
companyVisitSchema.index({ "checkOut.location": "2dsphere" });
companyVisitSchema.index(
    { salesPerson: 1 },
    {
        unique: true,
        partialFilterExpression: { status: "IN_PROGRESS" },
    }
);
companyVisitSchema.index({company: 1});
companyVisitSchema.index({status: 1});
companyVisitSchema.index(
    { "contactPerson.phone": 1 },
    { sparse: true }
);

companyVisitSchema.index(
    { "contactPerson.email": 1 },
    { sparse: true }
);
companyVisitSchema.index({meetingType: 1});
companyVisitSchema.index({outcome: 1});
companyVisitSchema.index({nextFollowupDate: 1});


export const CompanyVisit = mongoose.model("CompanyVisit", companyVisitSchema);
