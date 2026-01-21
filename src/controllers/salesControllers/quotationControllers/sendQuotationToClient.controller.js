import { uploadOnCloudinary } from "../../../utils/cloudinary.js";
import { sendMail } from "../../../utils/sendEmail.js";
import {
  apiError,
  apiResponse,
  asyncHandler,
  CompanyPerson,
  Company,
} from "../allImports.js";

const safeParseArray = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) return val;

  if (typeof val === "string") {
    // try JSON first
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
      return [parsed];
    } catch {
      // if not JSON, treat as single string
      return [val];
    }
  }
  return [val];
};

const uniq = (arr) => [
  ...new Set((arr || []).map((x) => String(x || "").trim()).filter(Boolean)),
];

const sendQuotationToClient = asyncHandler(async (request, response) => {
  let { clientEmail, subject, emailBody, companyIds } = request.body;
  const localFilePath = request?.file?.path;

  //normalize companyIds
  const companyIdsArr = uniq(safeParseArray(companyIds));
  if (!companyIdsArr.length) {
    throw new apiError(400, "companyIds is required");
  }

  // normalize clientEmail (NOTE: if frontend sends repeated keys, it may already be array)
  const clientEmailsArr = uniq(safeParseArray(clientEmail));

  if (!subject || !String(subject).trim()) {
    throw new apiError(400, "subject is required");
  }
  if (!emailBody || !String(emailBody).trim()) {
    throw new apiError(400, "emailBody is required");
  }

  //upload file once
  let cloudinaryData = null;
  if (localFilePath) {
    cloudinaryData = await uploadOnCloudinary(localFilePath);
    if (!cloudinaryData) {
      throw new apiError(400, "Unable to upload given file, please try again");
    }
  }

  //save quotation into all selected companies (NO email here)
  const quotationObj = {
    url: cloudinaryData?.secure_url ?? null,
    publicId: cloudinaryData?.public_id ?? null,
    resourceType: cloudinaryData?.resource_type ?? null,
    format: cloudinaryData?.format ?? null,
    emailBody,
    emailSubject: subject,
    quotationSendBy: request.user._id,
  };

  await Company.updateMany(
    { _id: { $in: companyIdsArr } },
    { $addToSet: { quotations: quotationObj } },
  );

  // resolve recipients ONCE
  let recipients = clientEmailsArr;

  if (!recipients.length) {
    // fetch emails for all companies in one query
    const persons = await CompanyPerson.find({
      company: { $in: companyIdsArr },
      email: { $exists: true, $ne: "" },
    }).select("email");

    recipients = uniq(persons.map((p) => p.email));
  }

  if (!recipients.length) {
    return response
      .status(200)
      .json(new apiResponse(200, {}, "No recipient emails found"));
  }

  // build email body once
  let downloadSection = "";
  if (cloudinaryData) {
    const originalName = request?.file?.originalname || "quotation";
    const downloadUrl = cloudinaryData.secure_url.replace(
      "/raw/upload/",
      `/raw/upload/fl_attachment:${originalName}/`,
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

  // send mail only once-per-recipient (NOT per company)
  await Promise.all(
    recipients.map((email) => sendMail(email, subject, htmlBody)),
  );

  return response
    .status(200)
    .json(new apiResponse(200, {}, "Email sent successfully"));
});

export { sendQuotationToClient };