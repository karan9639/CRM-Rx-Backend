import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const getResourceType = (mimetype) => {
  if (mimetype?.startsWith("image/")) {
    return "image";
  }
  return "raw"; // pdf, doc, docx, xls, etc
};


const uploadOnCloudinary = async (localFilepath, mimetype) => {
  try {
    if (!localFilepath) return null;
    const resourceType = getResourceType(mimetype);
const response = await cloudinary.uploader.upload(localFilepath, {
  resource_type: resourceType,
  access_mode: "public",
  use_filename: true,          // ✅ KEEP ORIGINAL NAME
  unique_filename: true,      // ✅ KEEP EXTENSION (.pdf)
});


    fs.unlinkSync(localFilepath); // safe here
    return response;
  } catch (error) {
    console.error("Cloudinary upload failed:", error.message);

    // delete file ONLY if it exists
    if (fs.existsSync(localFilepath)) {
      fs.unlinkSync(localFilepath);
    }

    throw error; // 🔥 DO NOT swallow
  }
};

const deleteFromCloudinary = async (publicId) => {
  try {
    if (!publicId) return null;

    const result = await cloudinary.uploader.destroy(publicId);
    // console.log("🗑️ Cloudinary delete result:", result);
    return result;
  } catch (error) {
    console.error("❌ Error deleting from Cloudinary:", error);
    return null;
  }
};

export { uploadOnCloudinary, deleteFromCloudinary };
