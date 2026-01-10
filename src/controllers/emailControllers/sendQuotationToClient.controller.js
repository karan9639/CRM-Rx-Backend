import { Company } from "../../models/company.model.js";
import { CompanyPerson } from "../../models/companyPerson.model.js";
import { uploadOnCloudinary } from "../../utils/cloudinary.js";
import { sendMail } from "../../utils/sendEmail.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const sendQuotationToClient = asyncHandler(async (request, response) => {
    let { clientEmail, subject, emailBody, companyIds } = request.body;
    const localFilePath = request?.file?.path;

    if (typeof companyIds === "string") {
        companyIds = JSON.parse(companyIds);
    }

    if (!Array.isArray(companyIds)) {
        companyIds = [companyIds];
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
            if (cloudinaryData) {
                await Company.findByIdAndUpdate(
                    companyId,
                    {
                        $addToSet: {
                            quotations: {
                                url: cloudinaryData.secure_url,
                                publicId: cloudinaryData.public_id,
                                resourceType: cloudinaryData.resource_type,
                                format: cloudinaryData.format,
                                emailBody,
                                emailSubject: subject,
                                quotationSendBy: request.user._id,
                            },
                        },
                    },
                    { new: true }
                );
            }

            let email;

            if(!clientEmail){
                const foundCompanyPerson = await CompanyPerson.findOne({ company: companyId });
                email = foundCompanyPerson?.email;
            }
            else{
                email = clientEmail;
            }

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

            await sendMail(email, subject, htmlBody);
        })
    );

    return response.status(200).json(
        new apiResponse(200, {}, "Email sent successfully")
    );
});


export {sendQuotationToClient}