import { apiResponse, asyncHandler, CompanyPerson } from "../allImports.js";

const deleteCompanyPerson = asyncHandler(async (request, response) => {
    const {companyPersonId} = request?.params;

    await CompanyPerson.findByIdAndDelete(companyPersonId);

    return response.status(200)
    .json(
        new apiResponse(200, {}, "Company person deleted successfully")
    )
});

export {deleteCompanyPerson}