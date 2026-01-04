import { CompanyPerson } from "../../models/companyPerson.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const companyPerson = asyncHandler(async (req, res) => {
  const { fullname, role, phone, email, company } = req.body;
  if (
    [fullname, role, phone, email, company].some(
      (emptyField) => emptyField === ""
    )
  ) {
    throw new apiError(400, "All fields are mandatory");
  }

  if (!req.user || !req.user?._id) {
    throw new apiError(401, "Unauthorized");
  }
  
  const companyPersonDetail = await CompanyPerson.create({
    fullname,
    role,
    phone,
    email,
    company,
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

export { companyPerson };