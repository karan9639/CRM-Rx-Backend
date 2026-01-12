// import { Company } from "../../../models/company.model.js";
// import { CompanyPerson } from "../../../models/companyPerson.model.js";
import { uploadOnCloudinary } from "../../../utils/cloudinary.js";
import { sendMail } from "../../../utils/sendEmail.js";
import { apiError, apiResponse, asyncHandler, CompanyPerson, Company } from "../allImports.js";

const sendQuotationToClient = asyncHandler(async (request, response) => {
    let { clientEmail, subject, emailBody, companyIds } = request.body;
    const localFilePath = request?.file?.path;

    if (typeof companyIds === "string") {
        companyIds = JSON.parse(companyIds);
    }
    if (!Array.isArray(companyIds)) {
        companyIds = [companyIds];
    }

    if (clientEmail) {
        if (typeof clientEmail === "string") {
            clientEmail = JSON.parse(clientEmail);
        }
        if (!Array.isArray(clientEmail)) {
            clientEmail = [clientEmail];
        }
    }

    let cloudinaryData = null;

    if (localFilePath) {
        cloudinaryData = await uploadOnCloudinary(localFilePath);
        if (!cloudinaryData) {
            throw new apiError(400, "Unable to upload given file, please try again");
        }
    }

    await Promise.all(
        companyIds.map(async (companyId) => {
            // if (cloudinaryData) {
                await Company.findByIdAndUpdate(
                    companyId,
                    {
                        $addToSet: {
                            quotations: {
                                url: cloudinaryData?.secure_url ?? null,
                                publicId: cloudinaryData?.public_id ?? null,
                                resourceType: cloudinaryData?.resource_type ?? null,
                                format: cloudinaryData?.format ?? null,
                                emailBody,
                                emailSubject: subject,
                                quotationSendBy: request.user._id,
                            },
                        },
                    },
                    { new: true }
                );
            // }

            let emails = clientEmail;

            if (!emails || emails.length === 0) {
                const foundCompanyPerson = await CompanyPerson.findOne({ company: companyId });
                if (foundCompanyPerson?.email) {
                    emails = [foundCompanyPerson.email];
                }
            }

            if (!emails || emails.length === 0) return;

            let downloadSection = "";

            if (cloudinaryData) {
                const downloadUrl = cloudinaryData.secure_url.replace(
                    "/raw/upload/",
                    `/raw/upload/fl_attachment:${request.file.originalname}/`
                );

                downloadSection = `
                    <p>
                        <a href="${downloadUrl}" target="_blank">Download Quotation</a>
                    </p>
                `;
            }

            const htmlBody = `
                <p>${emailBody}</p>
                ${downloadSection}
            `;

            await Promise.all(
                emails.map(email =>
                    sendMail(email, subject, htmlBody)
                )
            );
        })
    );

    return response.status(200).json(
        new apiResponse(200, {}, "Email sent successfully")
    );
});


export {sendQuotationToClient}