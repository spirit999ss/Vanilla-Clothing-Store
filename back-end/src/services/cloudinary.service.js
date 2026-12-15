import { cloudinary } from "../config/cloudinary.js";

export async function getAllCloudinaryImages() {
  let nextCursor = undefined;
  const allImages = [];

  do {
    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "image",
      max_results: 500,
      next_cursor: nextCursor,
    });

    allImages.push(...result.resources);
    nextCursor = result.next_cursor;
  } while (nextCursor);

  return allImages;
}
