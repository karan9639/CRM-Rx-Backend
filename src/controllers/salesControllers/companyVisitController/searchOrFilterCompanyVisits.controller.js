import mongoose from "mongoose";
import { apiResponse, asyncHandler, CompanyVisit } from "../allImports.js";

const searchOrFilterCompanyVisits = asyncHandler(async (req, res) => {
    const {status, outcome, meetingType, company} = req.query;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    if (!status && !outcome && !meetingType && !company) {
        throw new apiError(400, "Select at least one field to filter");
    }

    const filter = {
        salesPerson: new mongoose.Types.ObjectId(req.user._id)
    };

    if (status) {
        filter.status = { $regex: new RegExp(`^${status}$`, "i") };
    };

    if (outcome) {
        filter.outcome = { $regex: new RegExp(`^${outcome}$`, "i") };
    };

    if (meetingType) {
        filter.meetingType = { $regex: new RegExp(`^${meetingType}$`, "i") };
    };

    if (company) {
        if (!mongoose.isValidObjectId(company)) {
            throw new apiError(400, "Invalid company id");
        }
        filter.company = company;
    }

    const filteredCompanyVisits = await CompanyVisit.find(filter)
    .populate("salesPerson", "fullname email phone image")
    .populate("company", "companyName companyCity companyState companyPincode")
    .sort({createdAt: -1})
    .skip(skip)
    .limit(limit);

    const totalFilteredCompanyVisits = await CompanyVisit.countDocuments(filter);
    
    return res.status(200)
    .json(
        new apiResponse(200, {
            page, 
            totalFilteredCompanyVisits, 
            totalPages: Math.ceil(totalFilteredCompanyVisits/limit), 
            filteredCompanyVisits
        }, "Company Visits fetched successfully")
    )

});

export {searchOrFilterCompanyVisits}