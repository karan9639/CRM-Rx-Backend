import { Company } from "../../models/company.model.js";
import { CompanyPerson } from "../../models/companyPerson.model.js";
import { uploadOnCloudinary } from "../../utils/cloudinary.js";
import { sendMail } from "../../utils/sendEmail.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const sendQuotationToClient = asyncHandler(async (request, response) => {
    let {clientEmail, subject, emailBody, companyIds} = request?.body;
    const localFilePath = request?.file?.path;
    // const {companyId} = request?.params;
    if (!Array.isArray(companyIds)) {
        companyIds = [companyIds];
    }

    if(!localFilePath){
        throw new apiError(404, "File not found")
    }

    const cloudinaryResponse = await uploadOnCloudinary(localFilePath);

    if (!cloudinaryResponse) {
        throw new apiError(400, "Unable to upload given file, please try again");
    }

    const {secure_url, public_id, resource_type, format} = cloudinaryResponse;


    await Promise.all(companyIds.map(async (companyId) => {
        await Company.findByIdAndUpdate(
        companyId,
        {
            $addToSet: {
            quotations: {
                url: secure_url,
                publicId: public_id,
                resourceType: resource_type,
                format: format,
                emailBody: emailBody,
                emailSubject: subject,
                quotationSendBy: request.user._id,
            },
            },
        },
        { new: true }
        );

        const downloadUrl = secure_url.replace(
        "/raw/upload/",
        `/raw/upload/fl_attachment:${request.file.originalname}.pdf/`
        );

        const foundCompanyPerson = await CompanyPerson.findOne({
            company: companyId,
        });

        const email = foundCompanyPerson?.email || clientEmail;

        const htmlBody = `
            <p>${emailBody}</p>
            <p>
                <a href="${downloadUrl}" target="_blank">Download Quotation</a>
            </p>
        `;

        sendMail(email, subject, htmlBody)
    }))

    return response.status(200)
    .json(
        new apiResponse(200, {}, "Email sent successfully")
    )

});

export {sendQuotationToClient}