import { CompanyPerson } from "../../models/companyPerson.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const createCompanyPersonProfile = asyncHandler(async (req, res) => {
  const { fullname, role, phone, email, company } = req.body;
  if (
    [fullname, role, phone, email, company].some(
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
    company,
    companyPersonCreatedBy: req.user?._id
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