import dotenv from "dotenv";

dotenv.config();

const required = [
  "FIREBASE_SERVICE_ACCOUNT",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

const missing = required.filter((key) => !process.env[key]);

if (missing.length) {
  throw new Error(`Faltan variables de entorno: ${missing.join(", ")}`);
}

export const env = {
  port: process.env.PORT || 3000,
  frontendUrl: process.env.FRONTEND_URL,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  firebaseServiceAccount: JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT),
};
