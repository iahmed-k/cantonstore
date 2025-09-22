import { v2 as cloudinary } from "cloudinary";
import dotenv from 'dotenv';
dotenv.config();
// Check if Cloudinary credentials are available
const cloudName = process.env.CLOUDINARY_NAME;
const apiKey = process.env.CLOUDINARY_KEY;
const apiSecret = process.env.CLOUDINARY_SECRET;
console.log('Cloudinary Config:', { cloudName, apiKey: apiKey ? 'set' : 'not set', apiSecret: apiSecret ? 'set' : 'not set' });

if (!cloudName || !apiKey || !apiSecret) {
  console.warn("⚠️  Cloudinary credentials not found. Image uploads will be disabled.");
  console.warn("Please set CLOUDINARY_NAME, CLOUDINARY_KEY, and CLOUDINARY_SECRET in your .env file");
} else {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
  console.log("✅ Cloudinary configured successfully");
}

export const deleteImage = async (public_id) => {
  try {
    await cloudinary.uploader.destroy(public_id);
  } catch (err) {
    console.error("Cloudinary delete failed:", err.message);
  }
};

export default cloudinary;