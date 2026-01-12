// import { CompanyVisit } from "../../../models/companyVisit.model.js";
import { apiError, apiResponse, asyncHandler, CompanyVisit } from "../allImports.js";

const updateVisitedetail = asyncHandler(async (req, res) => {
  const { companyVisitId } = req.params;
  const allowedFields = [
    "contactPerson",
    "meetingType",
    "referredthrough",
    "projectName",
    "department",
    "productPitch",
    "outcome",
    "clientFeedback",
    "competitorInformation",
    "potentialOrderValue",
    "nextFollowupDate",
    "additionalNotes",
    "status",
    "longitude",
    "latitude",
    "accuracy",
  ];

  const updatedDetails = {};
  for (const fields of allowedFields) {
    if (req.body[fields] !== undefined) {
      updatedDetails[fields] =
        typeof req.body[fields] === "string"
          ? req.body[fields].trim()
          : req.body[fields];
    }
  }

  if (Object.keys(updatedDetails).length === 0) {
    throw new apiError(400, "No valid fields provided for update");
  }

  const result = await CompanyVisit.findOneAndUpdate(
    { _id: companyVisitId, role: "sales" },
    { $set: updatedDetails },
    { new: true, runValidators: true }
  );
  res
    .status(200)
    .json(new apiResponse(200, result, "visited detail updated successfully"));
});

export { updateVisitedetail };