import { env } from "../config/env.js";

const CLOUD_NAME = env.cloudinary.cloudName;

export function getCloudinaryImageUrl(image, options = {}) {
  const {
    width = 300,
    height = 300,
    crop = "fill",
    quality = "auto",
    format = "auto",
  } = options;

  if (!image || !image.publicId) {
    return null;
  }

  const transformation = `w_${width},h_${height},c_${crop},q_${quality},f_${format}`;
  const version = image.version ? `/v${image.version}` : "";

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformation}${version}/${image.publicId}`;
}

export function getCloudinaryOriginalUrl(image) {
  if (!image || !image.publicId) {
    return null;
  }

  const version = image.version ? `/v${image.version}` : "";
  const format = image.format ? `.${image.format}` : "";

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload${version}/${image.publicId}${format}`;
}
