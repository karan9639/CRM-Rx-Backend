import { CompanyPerson } from "../../models/companyPerson.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const updateCompanyPersonProfile = asyncHandler(async (req, res) => {
  const { companyId } = req.params;

  const allowedFields = ["fullname", "email", "role", "phone"];
  const updatedFields = {};
  for (const fields of allowedFields) {
    if (req.body[fields] !== undefined) {
      updatedFields[fields] = req.body[fields].trim();
    }
  }

  const updacompanyPersonProfile = await CompanyPerson.findOneAndUpdate(
    { _id: companyId },
    { $set: updatedFields },
    { new: true, runValidators: true }
  );

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        updacompanyPersonProfile,
        "company person's profile updated"
      )
    );
});

export { updateCompanyPersonProfile };
