import { getAllCloudinaryImages } from "../services/cloudinary.service.js";

export async function getImages(req, res) {
  try {
    const images = await getAllCloudinaryImages();

    res.json({
      success: true,
      total: images.length,
      images,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}
