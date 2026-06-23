import { isValidObjectId } from "mongoose";
import {
  apiError,
  apiResponse,
  asyncHandler,
  CompanyVisitFollowUp,
  CompanyVisit,
} from "../allImports.js";
// import { CompanyVisit } from "../../../models/companyVisit.model.js";

const createVisitDetails = asyncHandler(async (req, res) => {
  let {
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
    // status,
    longitude,
    latitude,
    accuracy,
    checkIn,
    checkOut,
  } = req.body;

  console.log("req.body", req.body);

  const { firstCompanyVisitId } = req?.params;

  if (
    (checkIn || checkOut) &&
    (longitude === undefined ||
      latitude === undefined ||
      accuracy === undefined)
  ) {
    throw new apiError(400, "Longitude, latitude and accuracy are required");
  }

  // if(outcome){
  //   if(outcome === "Follow-up Needed" || outcome === "Interested"){
  //     status = "IN_PROGRESS"
  //   }
  //   else if(outcome === "Not Interested" || outcome === "Deal Closed"){
  //     status = "COMPLETED"
  //   }

  //   else if(outcome === "No Meeting"){
  //     status = "PENDING"
  //   }
  // }

  if (checkIn && checkOut) {
    if (new Date(checkOut) < new Date(checkIn)) {
      throw new apiError(400, "Checkout cannot be before checkin");
    }
  }

  const companyVisitDetails = await CompanyVisit.create({
    salesPerson: req.user?._id,
    company,
    // status,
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

    ...(checkIn && {
      checkIn: {
        location: {
          type: "Point",
          coordinates: [longitude, latitude], // IMPORTANT ORDER
        },
        accuracy,
        checkedInAt: checkIn?.checkedInAt
          ? new Date(checkIn.checkedInAt)
          : new Date(),
      },
    }),

    ...(checkOut && {
      checkOut: {
        location: {
          type: "Point",
          coordinates: [longitude, latitude],
        },
        accuracy,
        checkedOutAt: checkOut?.checkedOutAt
          ? new Date(checkOut.checkedOutAt)
          : null,
      },
    }),
  });

  if (
    firstCompanyVisitId &&
    typeof firstCompanyVisitId === "string" &&
    firstCompanyVisitId.trim() !== "" &&
    isValidObjectId(firstCompanyVisitId)
  ) {
    // const foundCompanyVisitFollowUp = await CompanyVisitFollowUp.findOne({firstCompanyVisit: firstCompanyVisitId});
    await CompanyVisitFollowUp.findOneAndUpdate(
      {
        firstCompanyVisit: firstCompanyVisitId,
      },

      {
        $setOnInsert: {
          firstCompanyVisit: firstCompanyVisitId,
        },

        $addToSet: {
          followUps: companyVisitDetails._id,
        },
      },

      {
        new: true,
        upsert: true,
      }
    );
  }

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