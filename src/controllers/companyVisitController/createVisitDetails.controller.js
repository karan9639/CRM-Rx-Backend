import { isValidObjectId } from "mongoose";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";
import { CompanyVisit } from "../../models/companyVisit.model.js";

const createVisitDetails = asyncHandler(async (req, res) => {
  const {
    company, //company id
    contactPerson,
    meetingType,
    referredthrough,
    projectName,
    department,
    productPitch,
    outcome,
    clientFeedback,
    competitorInformation,
    potentialOrderValue,
    nextFollowupDate,
    additionalNotes,
    status,
    longitude,
    latitude,
    accuracy,
  } = req.body;

  if (
    longitude === undefined ||
    latitude === undefined ||
    accuracy === undefined
  ) {
    throw new apiError(400, "Longitude, latitude and accuracy are required");
  }
  const companyVisitDetails = await CompanyVisit.create({
    salesPerson: req.user?._id,
    company,
    status,
    contactPerson,
    meetingType,
    referredthrough,
    projectName,
    department,
    productPitch,
    outcome,
    clientFeedback,
    competitorInformation,
    potentialOrderValue,
    nextFollowupDate,
    additionalNotes,
    checkIn: {
      location: {
        type: "Point",
        coordinates: [longitude, latitude], // IMPORTANT ORDER
      },
      accuracy,
      checkedInAt: new Date(),
    },
    checkOut: {
        location: {
            type: "Point",
            coordinates: [longitude, latitude]
        },
        accuracy,
        checkedOutAt: new Date()
    }
  });

  res
    .status(201)
    .json(
      new apiResponse(
        201,
        companyVisitDetails,
        "visit details created successfully"
      )
    );
});

export { createVisitDetails };