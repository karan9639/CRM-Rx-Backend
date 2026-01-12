import { isValidObjectId } from "mongoose";
// import { CompanyPerson } from "../../../models/companyPerson.model.js";
import { apiError, apiResponse, asyncHandler, CompanyPerson } from "../allImports.js";

const createCompanyPersonProfile = asyncHandler(async (req, res) => {
  const { fullname, role, phone, email } = req.body;
  // this is a reference of parent companyId
  const { companyId } = req.params;
  if (!isValidObjectId(companyId)) {
    throw new apiError(400, "Invalid company Id");
  }
  if (
    [fullname, role, phone, email].some(
      (inputField) =>
        inputField === undefined || inputField.toString().trim() === ""
    )
  ) {
    throw new apiError(400, "All fields are required");
  }

  const companyPersonDetail = await CompanyPerson.create({
    fullname,
    role,
    phone,
    email,
    company: companyId,
    companyPersonCreatedBy: req.user?._id,
  });

  return res
    .status(201)
    .json(
      new apiResponse(
        201,
        companyPersonDetail,
        "company Person's details created successfully"
      )
    );
});

export { createCompanyPersonProfile };
